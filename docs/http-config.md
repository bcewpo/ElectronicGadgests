# HTTP/2 and HTTP/3 Configuration

## HTTP/2 Configuration

### Apache (.htaccess)
```apache
# Enable HTTP/2
LoadModule http2_module modules/mod_http2.so

# Force HTTP/2
<IfModule mod_http2.c>
    Protocols h2 h2c http/1.1
</IfModule>

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

### Nginx
```nginx
# Enable HTTP/2
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    
    server_name yourdomain.com;
    
    # SSL configuration
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    # HTTP/2 push
    location = /index.html {
        http2_push /css/main.css;
        http2_push /js/main.js;
    }
}
```

## HTTP/3 Configuration

### Nginx (with QUIC)
```nginx
# HTTP/3 requires QUIC support
server {
    listen 443 quic reuseport;
    listen 443 ssl http2;
    
    ssl_protocols TLSv1.3;
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    add_header Alt-Svc 'h3=":443"; ma=86400';
}
```

## Performance Impact

- **HTTP/2**: 15-30% faster than HTTP/1.1
- **HTTP/3**: 30-50% faster than HTTP/2 (especially on high latency)
- **Multiplexing**: Multiple requests over single connection
- **Server Push**: Push resources before they're requested

## Testing

```bash
# Check HTTP version
curl -I --http2 https://yourdomain.com

# Test HTTP/3
curl --http3 https://yourdomain.com
```
