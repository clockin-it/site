# Conectar el dispositivo

El Kiosk es **un solo dispositivo que todos usan** para marcar, como una tableta en la pared de la entrada. Antes de usarlo, usted conecta el dispositivo al sistema de la empresa. Eso se llama **emparejar**.

> Esta pestaña es para **quien cuida el dispositivo**, como RR. HH. Se hace una sola vez. ¿Solo quiere marcar? Vea [Marcar entrada y salida](#punching).

## ¿Qué dispositivo usar?

Una **tableta** o un **celular** con cámara, enchufado y con internet.

- **Android:** descargue **clockin.it kiosk** en **Google Play**.
- **iPad o iPhone:** descargue **clockin.it kiosk** en la **App Store**.

Los botones de las tiendas están en [Descargar la aplicación](#download).

> **¡Cuidado!** El Kiosk también se abre en el navegador, en **kiosk.clockin.it**, pero ahí **nadie puede marcar**: el navegador no reconoce el rostro. Use la aplicación.

## ¿De pie o acostado?

Deje el dispositivo **de pie**: funciona en todos. En algunas tabletas, la pantalla también gira cuando están acostadas. En otras, se queda siempre de pie.

![La pantalla para conectar el dispositivo, en una tableta acostada](pairing-tablet-wide.png)

## Antes de empezar: tenga el código

1. En el **Admin Web** o en el **App Admin**, cree el Kiosk.
2. Aparece una ventana con la **Empresa** y el **Código de emparejamiento**, de **8** letras y números.
3. Deje esa ventana abierta.

El código vale por **1 hora** y solo sirve **una vez**.

## Cómo conectar el dispositivo

Abra la aplicación y siga los números de la figura:

1. **Código de verificación:** escriba el **Código de emparejamiento**. Es el mismo código, con otro nombre.
2. **Empresa:** escriba el nombre de la empresa y tóquela en la lista que aparece.
3. **Registrar Kiosk:** casi nunca hace falta. Con el código y la empresa correctos, el dispositivo se conecta **solo**.

![La pantalla para conectar el dispositivo, con los números del 1 al 3](pairing-form-phone.png)

¿Recibió el código en un **mensaje**, junto con la empresa? Copie el texto entero y péguelo en uno de los campos. Se llenan los dos.

## Después de conectar el dispositivo

1. El Kiosk trae las personas y los rostros. Espere hasta leer **Colaboradores sincronizados**.
2. Toque **Ok**.
3. El dispositivo pregunta si puede usar la **cámara**. Toque **Permitir**.
4. ¡Listo! La cámara se encendió, y todos ya pueden [marcar](#punching).

![La ventana que avisa que las personas y los rostros llegaron](pairing-done.png)

## ¿El código venció?

El aviso dice: **Código de registro expirado**. Quiere decir que pasó más de 1 hora.

1. Toque **Ok**.
2. En el **Admin Web** o en el **App Admin**, abra el Kiosk y haga clic en **Generar código nuevo** (en el App Admin, **Generar nuevo código**).
3. Escriba el código nuevo en el dispositivo.

![El aviso de que el código venció](pairing-expired.png)

¿El Kiosk ya está **Activo** en otro dispositivo? Entonces no se puede hacer otro código: cree **un Kiosk nuevo**.

## ¿El código está mal?

El aviso solo dice: **No autorizado**. Revise, en este orden:

1. ¿El código está **igual** al de la ventana? Mire letra por letra.
2. ¿La **empresa** es la correcta? El código solo funciona en la empresa en que se creó el Kiosk.
3. ¿El código ya se **usó**, o alguien hizo uno **más nuevo**? Entonces ya no vale.
4. ¿Nada funcionó? Haga otro código.

![El aviso de que el código no fue aceptado](pairing-wrong.png)

## ¿No logra conectarlo? Revise

- **Empresa no encontrada:** escriba de nuevo y elíjala en la lista.
- **No se pudo verificar la empresa:** el dispositivo está sin internet, o el sistema está fuera de servicio. Revise la internet e intente de nuevo.
- **Sin permiso para la cámara:** deje que la aplicación use la cámara, en la configuración del dispositivo.
- **Este colector fue desactivado:** alguien desactivó este Kiosk. Cree **uno nuevo** y conecte el dispositivo con su código.

## ¿Hay marcaciones guardadas en el dispositivo?

Debajo del botón, puede aparecer que algunas **marcaciones aún no llegaron al servidor**. Una marcación es cada vez que alguien marcó.

- Conecte el dispositivo **a la misma empresa**: se envían solas.
- Si elige **otra empresa**, el Kiosk pregunta antes. **Emparejar y borrar** borra esas marcaciones **para siempre**.

## ¿Qué hacer ahora?

- Enséñeles a todos a [marcar](#punching).
- Guarde el [Código de administrador](#admin). Es otro código: abre los ajustes del dispositivo.
- ¿Alguien nuevo en la empresa? Vea [Sincronizar](#sync).
- ¿Quiere cambiar el idioma, el sonido o la cámara? Vea [Menú y configuración](#settings).
