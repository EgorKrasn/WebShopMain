from slowapi import Limiter
from slowapi.util import get_remote_address

# Общий лимитер для всего приложения / Shared rate limiter for the whole app
# Используется и в main.py, и в роутерах / Used by main.py and all routers
limiter = Limiter(key_func=get_remote_address, default_limits=["120/minute"])