from sqlalchemy import Column, Integer, String, Float, DateTime, JSON, ForeignKey
from sqlalchemy.orm import declarative_base
from datetime import datetime

Base = declarative_base()

class ZoneConfig(Base):
    __tablename__ = "zone_configs"
    id = Column(String, primary_key=True, index=True)
    name = Column(String, index=True)
    coordinates = Column(JSON)
    threshold = Column(Float, default=0.0015)
    created_at = Column(DateTime, default=datetime.utcnow)

class DensitySnapshot(Base):
    __tablename__ = "density_snapshots"
    # Note: For TimescaleDB, id is often omitted or timestamp is primary key component
    # We will use id for simplicity but standard hypertable needs timestamp
    id = Column(Integer, primary_key=True, autoincrement=True)
    zone_id = Column(String, index=True)
    count = Column(Integer)
    density = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow, primary_key=True)

class AlertEvent(Base):
    __tablename__ = "alert_events"
    id = Column(Integer, primary_key=True, autoincrement=True)
    zone_id = Column(String, index=True)
    severity = Column(String)
    density = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)
