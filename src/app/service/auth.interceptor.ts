import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';

const AUTH_KEY = 'auth';

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const token = getStoredToken();
  if (token) {
    const authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    return next(authReq);
  }
  return next(req);
};

function getStoredToken(): string | null {
  try {
    const data = localStorage.getItem(AUTH_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      return parsed?.token ?? null;
    }
  } catch {
    // ignore
  }
  return null;
}
