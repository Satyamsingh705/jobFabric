package com.jobfabric.backend.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

@Service
public class CookieService {

  private final String cookieName;
  private final boolean secure;
  private final String sameSite;

  public CookieService(
      @Value("${app.cookie.name}") String cookieName,
      @Value("${app.cookie.secure}") boolean secure,
      @Value("${app.cookie.same-site}") String sameSite
  ) {
    this.cookieName = cookieName;
    this.secure = secure;
    this.sameSite = sameSite;
  }

  public ResponseCookie buildAuthCookie(String jwt) {
    return ResponseCookie.from(cookieName, jwt)
        .httpOnly(true)
        .secure(secure)
        .path("/")
        .sameSite(sameSite)
        .maxAge(60L * 60L) // 1 hour
        .build();
  }

  public ResponseCookie clearAuthCookie() {
    return ResponseCookie.from(cookieName, "")
        .httpOnly(true)
        .secure(secure)
        .path("/")
        .sameSite(sameSite)
        .maxAge(0)
        .build();
  }

  public String getCookieName() {
    return cookieName;
  }
}
