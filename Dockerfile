# Sử dụng nginx alpine (nhẹ, chỉ ~25MB)
FROM nginx:alpine

# Xóa file mặc định của nginx
RUN rm -rf /usr/share/nginx/html/*

# Copy các file static vào thư mục nginx
COPY --chmod=644 index.html /usr/share/nginx/html/
COPY --chmod=644 styles.css /usr/share/nginx/html/
COPY --chmod=644 questions.js /usr/share/nginx/html/
COPY --chmod=644 flashcards.js /usr/share/nginx/html/
COPY --chmod=644 app.js /usr/share/nginx/html/

# Copy cấu hình nginx tùy chỉnh
COPY --chmod=644 nginx.conf /etc/nginx/conf.d/default.conf

# Đảm bảo quyền đọc cho thư mục
RUN chmod -R 755 /usr/share/nginx/html

# Expose port 8080 (Fly.io yêu cầu)
EXPOSE 8080

# Khởi chạy nginx
CMD ["nginx", "-g", "daemon off;"]
