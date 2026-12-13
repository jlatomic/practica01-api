# ¿Qué es un proxy inverso?

## 1. Definición
Un **proxy inverso** (*reverse proxy*) es un servidor que se coloca
delante de uno o varios servidores internos y recibe las peticiones de
los clientes en su nombre.

Para el cliente, el proxy inverso es el punto de entrada al servicio: el
cliente se conecta a él y no necesita conocer la dirección ni los
detalles de los servidores internos. El proxy recibe la petición, decide
a qué servidor debe enviarla y, cuando obtiene la respuesta, se la
devuelve al cliente.

Se llama *inverso* porque actúa en nombre de los servidores de destino.
En cambio, un **proxy directo** (*forward proxy*) suele actuar en nombre
de los clientes para acceder a servicios externos.

## 2. Cómo funciona
El flujo habitual es el siguiente:
1.  Un cliente (por ejemplo, un navegador) solicita una página o un recurso.
2.  La petición llega al proxy inverso, que está publicado como punto de entrada.
3.  El proxy analiza la petición y selecciona el servidor interno adecuado. Puede hacerlo según el dominio, la ruta solicitada, la carga de los servidores u otras reglas.
4.  El servidor interno procesa la petición y devuelve una respuesta al proxy.
5.  El proxy inverso entrega la respuesta al cliente.

El cliente ve la dirección pública del proxy, mientras que los servidores internos pueden permanecer en una red privada.

## 3. Diagrama de arquitectura
``` mermaid
flowchart LR
    C["Cliente<br/>(navegador o aplicación)"]
    RP["Proxy inverso<br/>(punto de entrada)"]
    S1["Servidor web A"]
    S2["Servidor web B"]
    S3["Servidor de aplicaciones"]

    C -->|"1. Petición HTTP/HTTPS"| RP
    RP -->|"2. Reenvía según las reglas"| S1
    RP -->|"2. Reenvía según las reglas"| S2
    RP -->|"2. Reenvía según las reglas"| S3
    S1 -->|"3. Respuesta"| RP
    S2 -->|"3. Respuesta"| RP
    S3 -->|"3. Respuesta"| RP
    RP -->|"4. Respuesta al cliente"| C
```

*El diagrama muestra varios servidores posibles. En cada petición, el proxy selecciona el destino que corresponda; no tiene por qué enviarla a todos.*

## 4. ¿Para qué se utiliza?
Un proxy inverso puede aportar varias ventajas:

-   **Balanceo de carga:** distribuye las peticiones entre varios servidores para repartir el trabajo y evitar que uno solo soporte toda la carga.
-   **Seguridad y ocultación de la infraestructura:** evita exponer directamente los servidores internos y permite centralizar determinadas reglas de acceso.
-   **Terminación TLS/HTTPS:** puede encargarse de las conexiones cifradas con los clientes y comunicarse después con los servidores internos mediante el protocolo configurado.
-   **Enrutamiento:** dirige las peticiones a distintos servicios según el dominio o la ruta. Por ejemplo, `/api` puede ir a un servidor y `/web` a otro.
-   **Caché:** puede guardar temporalmente respuestas para reducir el trabajo de los servidores de origen y acelerar determinadas solicitudes.
-   **Centralización:** permite gestionar en un único punto aspectos como certificados, cabeceras, registros y algunas políticas de seguridad.

No todas estas funciones están necesariamente activadas: dependen del producto y de su configuración.

## 5. Diferencia entre proxy directo y proxy inverso
  -----------------------------------------------------------------------
  Característica          Proxy directo (*forward Proxy inverso (*reverse
                          proxy*)                 proxy*)
  ----------------------- ----------------------- -----------------------
  Actúa en nombre de      Los clientes            Los servidores

  Se coloca delante de    Los clientes            Los servidores

  Objetivo habitual       Controlar o mediar el   Publicar, proteger y
                          acceso de clientes a    distribuir el acceso a
                          servicios externos      servicios internos

  Quién suele             El cliente o la         El administrador del
  configurarlo            organización del        servicio
                          cliente                 
  -----------------------------------------------------------------------

## 6. Ejemplo práctico
Imaginemos que una empresa tiene una aplicación web formada por dos partes:
-   Una interfaz web atendida por un servidor.
-   Una API atendida por otro servidor.

La empresa publica un único nombre, por ejemplo `https://www.empresa.com`, que apunta al proxy inverso.

El proxy puede aplicar estas reglas:
-   Las peticiones a `https://www.empresa.com/` se envían al servidor de la interfaz web.
-   Las peticiones a `https://www.empresa.com/api/` se envían al servidor de la API.

Desde el punto de vista del usuario, todo forma parte del mismo sitio web. La infraestructura interna queda detrás del proxy.

## 7. Productos habituales
Algunos programas que pueden desempeñar la función de proxy inverso son:

-   **Nginx**
-   **HAProxy**
-   **Apache HTTP Server**
-   **Traefik**
-   **Envoy**
-   **Caddy**

## 8. Idea clave
Un proxy inverso es la **puerta de entrada situada delante de los servidores**. Recibe las peticiones de los clientes, las dirige al servicio interno adecuado y devuelve las respuestas. Además de simplificar el acceso, puede aportar balanceo de carga, terminación HTTPS, caché y una capa adicional de protección.


