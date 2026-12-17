from datetime import datetime, timezone
from pathlib import Path
import re
import secrets
import sqlite3
from typing import Literal

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "subscribers.db"
HANDLE_RE = re.compile(r"^[a-zA-Z0-9_]{2,15}$")

app = FastAPI(title="reijjb Access Gate API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_conn() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS subscribers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                x_handle TEXT NOT NULL UNIQUE,
                access_token TEXT NOT NULL UNIQUE,
                status TEXT NOT NULL DEFAULT 'subscribed',
                created_at TEXT NOT NULL,
                last_seen_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


init_db()


def normalize_handle(raw: str) -> str:
    cleaned = raw.strip().lstrip("@").lower()
    if not HANDLE_RE.match(cleaned):
        raise HTTPException(
            status_code=400,
            detail="Enter a valid X @username (2-15 letters, numbers, or _).",
        )
    return f"@{cleaned}"


class VerifyRequest(BaseModel):
    handle: str


class StatusUpdateRequest(BaseModel):
    status: Literal["subscribed", "blocked"]


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/access/status")
def check_status(token: str = Query(default="")) -> dict[str, object]:
    token = token.strip()
    if not token:
        return {"allowed": False}

    with get_conn() as conn:
        row = conn.execute(
            "SELECT x_handle, status FROM subscribers WHERE access_token = ?",
            (token,),
        ).fetchone()
        if not row or row["status"] != "subscribed":
            return {"allowed": False}

        conn.execute(
            "UPDATE subscribers SET last_seen_at = ? WHERE access_token = ?",
            (utc_now(), token),
        )
        conn.commit()
        return {"allowed": True, "handle": row["x_handle"]}


@app.post("/api/access/verify")
def verify_handle(payload: VerifyRequest) -> dict[str, object]:
    raw = payload.handle.strip()
    now = utc_now()

    # Easter-egg bonus for attentive visitors ("t_O" -> "O")
    if raw in {"O", "О"}:
        bonus_handle = "@bonus_o"
        with get_conn() as conn:
            row = conn.execute(
                "SELECT access_token FROM subscribers WHERE x_handle = ?",
                (bonus_handle,),
            ).fetchone()
            if row:
                conn.execute(
                    "UPDATE subscribers SET last_seen_at = ? WHERE x_handle = ?",
                    (now, bonus_handle),
                )
                conn.commit()
                token = row["access_token"]
            else:
                token = secrets.token_urlsafe(32)
                conn.execute(
                    """
                    INSERT INTO subscribers (x_handle, access_token, status, created_at, last_seen_at)
                    VALUES (?, ?, 'subscribed', ?, ?)
                    """,
                    (bonus_handle, token, now, now),
                )
                conn.commit()
        return {
            "allowed": True,
            "handle": "Bonus (t_O)",
            "token": token,
            "bonus": True,
        }

    x_handle = normalize_handle(raw)

    with get_conn() as conn:
        row = conn.execute(
            "SELECT access_token, status FROM subscribers WHERE x_handle = ?",
            (x_handle,),
        ).fetchone()

        if row:
            if row["status"] != "subscribed":
                raise HTTPException(
                    status_code=403,
                    detail=f"Access for {x_handle} is currently blocked.",
                )
            conn.execute(
                "UPDATE subscribers SET last_seen_at = ? WHERE x_handle = ?",
                (now, x_handle),
            )
            conn.commit()
            return {
                "allowed": True,
                "handle": x_handle,
                "token": row["access_token"],
            }

        token = secrets.token_urlsafe(32)
        conn.execute(
            """
            INSERT INTO subscribers (x_handle, access_token, status, created_at, last_seen_at)
            VALUES (?, ?, 'subscribed', ?, ?)
            """,
            (x_handle, token, now, now),
        )
        conn.commit()
        return {
            "allowed": True,
            "handle": x_handle,
            "token": token,
        }


@app.get("/api/subscribers")
def list_subscribers() -> dict[str, object]:
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT id, x_handle, status, created_at, last_seen_at
            FROM subscribers
            ORDER BY id DESC
            """
        ).fetchall()
    return {
        "total": len(rows),
        "subscribers": [dict(r) for r in rows],
    }


@app.patch("/api/subscribers/{handle}")
def update_subscriber_status(handle: str, payload: StatusUpdateRequest) -> dict[str, object]:
    x_handle = normalize_handle(handle)
    with get_conn() as conn:
        cur = conn.execute(
            "UPDATE subscribers SET status = ? WHERE x_handle = ?",
            (payload.status, x_handle),
        )
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Subscriber not found.")
    return {"handle": x_handle, "status": payload.status}
