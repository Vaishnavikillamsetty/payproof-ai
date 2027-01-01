import logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

import threading
import time
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from sqlalchemy.exc import OperationalError
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import cases, metrics, webhooks
from app.db.session import engine
from app.db import models

from app.db.init_db import init_db

database_ready = threading.Event()


def prepare_database():
    """Creates the tables, and keeps trying if the database is not reachable yet."""
    while not database_ready.is_set():
        try:
            init_db()
            database_ready.set()
        except OperationalError:
            logger.error("The database is not reachable. Trying again in 15 seconds.")
            time.sleep(15)


@asynccontextmanager
async def lifespan(_: FastAPI):
    # In the background, so the server always starts and can say what is wrong
    threading.Thread(target=prepare_database, daemon=True).start()
    yield


app = FastAPI(title="PayProof AI Backend", lifespan=lifespan)


@app.exception_handler(OperationalError)
async def database_unavailable(_: Request, error: OperationalError):
    logger.error("Database error: %s", error.orig)
    return JSONResponse({"detail": "The database is not available right now."}, status_code=503)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(cases.router)
app.include_router(metrics.router)
app.include_router(webhooks.router, prefix="/webhooks", tags=["webhooks"])

@app.get("/health")
def health_check():
    return {"status": "ok", "database": "ready" if database_ready.is_set() else "unavailable"}
