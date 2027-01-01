@echo off
title Minha TV - Canal90

cd /d "%~dp0"

rem Acha a TV mais nova da pasta: tv-v7.html, tv-v8.html, ...
rem Se nao tiver nenhuma versionada, usa index.html (nome
rem atual, igual ao GitHub) e, por ultimo, tv.html.
set "TV="
for /f "delims=" %%F in ('dir /b /o-n tv-v*.html 2^>nul') do (
  if not defined TV set "TV=%%F"
)
if not defined TV if exist "index.html" set "TV=index.html"
if not defined TV set "TV=tv.html"
if not exist "%TV%" (
  echo Nao achei tv-v*.html, index.html nem tv.html nesta pasta.
  pause
  exit /b 1
)

echo ====================================
echo       INICIANDO MINHA TV
echo ====================================
echo.
echo Arquivo da TV: %TV%
echo Iniciando servidor Python...

start "Servidor" /min py -m http.server 8000 --bind 127.0.0.1

timeout /t 2 /nobreak >nul

rem Abre por localhost (nome), nunca 127.0.0.1 (numero):
rem pelo numero o YouTube nao toca video de musica incorporado.
start "" "http://localhost:8000/%TV%"

echo.
echo TV iniciada em http://localhost:8000/%TV%
exit
