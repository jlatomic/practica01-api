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




# Qué es un SaaS
Entender esta diferencia es fundamental para los estudiantes, porque define cómo consumimos la tecnología hoy en día y cuáles son los trade-offs (ventajas y desventajas) de trabajar así.

---

## 13. ¿Qué es un SaaS? (Y por qué Vercel lo es)
A lo largo de esta charla hemos usado (o usaremos) Tailscale, GitHub y Vercel. Todos ellos comparten un modelo de negocio y distribución que domina la industria moderna: el **SaaS (Software as a Service)**.

### La definición sencilla
**SaaS** es un modelo de distribución de software en el que el proveedor aloja la aplicación y sus datos en sus propios servidores (la nube), y tú accedes a ella a través de Internet (normalmente con un navegador), pagando una suscripción o un consumo por uso.

**La analogía:** 
*   **Software tradicional (On-premise):** Compras el coche, lo aparcas en tu garaje, pagas el seguro, la gasolina y te encargas de las averías. (Instalabas el software en tu servidor, actualizabas, hacías copias de seguridad).
*   **SaaS:** Usas un servicio de *carsharing* (como Uber o Cabify). No te preocupas por el mantenimiento, las revisiones ni el seguro. Solo pagas cuando lo usas. Si el coche se avería, la empresa te da otro.

### Características clave del SaaS
1.  **No hay instalación local:** Solo necesitas un navegador. El software vive en la nube del proveedor.
2.  **Actualizaciones automáticas:** El proveedor actualiza el software constantemente y tú recibes las mejoras sin hacer nada.
3.  **Pago por suscripción o uso:** No hay una gran inversión inicial (CAPEX), sino un gasto operativo recurrente (OPEX).
4.  **Multiusuario y centralizado:** Miles de empresas usan la misma infraestructura (multitenancy), aunque sus datos estén aislados y seguros.
5.  **Escalabilidad:** Si necesitas más potencia o almacenamiento, el proveedor lo gestiona por ti (normalmente cambiando de plan).

### Ejemplos de SaaS en tu día a día
*   **Ofimática:** Google Workspace (Gmail, Docs) o Microsoft 365.
*   **Entretenimiento:** Netflix o Spotify.
*   **Diseño:** Figma o Canva.
*   **Desarrollo:** GitHub (repositorios), Vercel (despliegue) o DeepSeek (la API del modelo).

### ¿Por qué Vercel es un SaaS (y un PaaS)?
Vercel es un **SaaS** porque cumples sus características: accedes a su panel web, pagas por el uso (o tienes una capa gratuita) y ellos se encargan de toda la infraestructura y las actualizaciones. 

Sin embargo, en el mundo del desarrollo, a Vercel se le llama técnicamente **PaaS (Platform as a Service)**. ¿Por qué? 
Porque no es solo una aplicación que *usas*, sino una **plataforma donde ejecutas tu propio código** (tu API de Node.js). Vercel pone los servidores, el sistema operativo, el enrutamiento y el escalado, y tú solo aportas tu aplicación. 

*   **IaaS** (Infrastructure as a Service): Te alquilan el hardware virtual (ej. un VPS, una máquina en AWS EC2). Tú instalas el sistema operativo y el software.
*   **PaaS** (Platform as a Service): Te dan el entorno listo para que subas tu código (Vercel, Heroku).
*   **SaaS** (Software as a Service): Te dan la aplicación ya terminada para que la uses (Gmail, Notion).

### El "Trade-off": Lo que ganas y lo que cedes
Trabajar con SaaS/PaaS como Vercel es el estándar profesional por una razón. Pero, como todo en arquitectura, tiene un equilibrio:

| Ganas... | Pero cedes... |
| :--- | :--- |
| **Velocidad:** Despliegas en segundos. | **Control:** No puedes tocar el sistema operativo ni las configuraciones más profundas del servidor. |
| **Cero mantenimiento:** Olvídate de actualizar servidores o parchear vulnerabilidades. | **Dependencia (*Vendor Lock-in*):** Si Vercel cambia sus precios o cierra, migrar tu aplicación puede ser un dolor de cabeza. |
| **Escalabilidad automática:** Si tu app se hace viral, Vercel absorbe el tráfico. | **Costes variables:** Si tu app tiene un uso muy alto, la factura puede crecer exponencialmente (aunque hay límites de gasto). |
| **Seguridad gestionada:** Ellos se encargan del firewall y el cifrado. | **Privacidad:** Tu código y tus datos residen en sus servidores (cumpliendo las leyes, pero no están en tu sótano). |

### Punto pedagógico
Desplegar en Vercel es relativamente sencillo con un par de clics, es el momento perfecto para hacer la pregunta:
> *"Si Vercel lo hace todo por mí... ¿por qué existe Tailscale? ¿Por qué no todo el mundo usa la nube?"*
La respuesta es el **control y el coste**. Tailscale y un servidor local (o un VPS) te dan control absoluto, y para ciertos proyectos, es más barato o más seguro. 
La lección final es que **ser un buen profesional no es dominar una sola herramienta, sino entender los modelos (Local vs. Cloud/SaaS) y saber cuándo elegir cada uno según el problema, el presupuesto y las necesidades del cliente.**

---



# Despliegue en un máquina linux
## Nuestra máquina linux
Podemos tener en casa o en un lugar una máquina linux que nos permita realizar los despliegues.
Puede ser un PC o algo más pequeño.

En nuestro caso, tenemos una máquina con Ubuntu 24 desde donde vamos a realizar el despliegue
Se ha instalado Tailscale y con ello tenemos una red entre los equipos que tienen instalado esta herramienta.
La máquina Ubuntu 24 tiene instalado el servicio SSH con el que podremos conectarnos y operar. Desde ahí podremos desplegar y hacer lo que sea necesario.

```ssh
ssh <user>@<ip>
```
Una opción nada segura es a través de abrir en el router el puerto 22 y mediante NAT dirigir el tráfico a la ip donde se encuentra nuestra máquina Server (Ubuntu 24)

En mi caso la ip que me da tailscale es:
100.67.36.99

Desde otra máquina de mi red tailscale puedo conectarme. Por ejemplo, mi portátil.






