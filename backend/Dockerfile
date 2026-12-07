# ---------- 1. Compilar: imagen grande, con Maven y el JDK ----------
FROM maven:3.9-eclipse-temurin-25 AS build
WORKDIR /app

# Primero solo el pom: mientras no cambie, Docker reutiliza las dependencias
# ya descargadas aunque cambies el código.
COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
# Sin tests: contextLoads necesita una base de datos, y aquí no la hay.
RUN mvn -B package -DskipTests

# ---------- 2. Ejecutar: imagen pequeña, solo con Java y el jar ----------
# No usamos alpine: le faltan librerías que Java necesita para las miniaturas.
FROM eclipse-temurin:25-jre
WORKDIR /app

# Las fotos van a /data. Ahí se monta el volumen desde fuera (Railway no
# admite la instrucción VOLUME).
ENV STORAGE_LOCATION=/data

COPY --from=build /app/target/wedding-gallery-api-*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
