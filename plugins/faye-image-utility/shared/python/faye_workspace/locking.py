"""Process locks released by the operating system after crashes as well as exit."""

from contextlib import contextmanager
import os
import time


@contextmanager
def file_lock(path, timeout=60):
    """Lock a previously containment-checked local file without stale lock theft."""

    # Windows can lock byte zero beyond EOF. Writing a placeholder first can
    # collide with another caller's lock before the retry loop even starts.
    with open(path, "a+b") as stream:
        deadline = time.monotonic() + timeout
        while True:
            try:
                stream.seek(0)
                if os.name == "nt":
                    import msvcrt
                    msvcrt.locking(stream.fileno(), msvcrt.LK_NBLCK, 1)
                else:
                    import fcntl
                    fcntl.flock(stream.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
                break
            except OSError:
                if time.monotonic() >= deadline:
                    raise TimeoutError("Workspace setup is busy; retry after the other operation finishes.")
                time.sleep(0.05)
        try:
            yield
        finally:
            stream.seek(0)
            if os.name == "nt":
                import msvcrt
                msvcrt.locking(stream.fileno(), msvcrt.LK_UNLCK, 1)
            else:
                import fcntl
                fcntl.flock(stream.fileno(), fcntl.LOCK_UN)
