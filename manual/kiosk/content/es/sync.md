# Sincronizar

El Kiosk guarda en el dispositivo a las **personas** y sus **rostros**. También guarda las **marcaciones** que aún no envió. Sincronizar es **intercambiar las novedades** con el sistema de la empresa.

> **Cualquier persona** puede sincronizar, sin código. Quien tiene el [Código de administrador](#admin) puede hacerlo de nuevo cuando quiera.

## Qué va y qué viene

- **Viene al dispositivo:** quién entró a la empresa, quién salió y los rostros nuevos.
- **Va a la empresa:** las marcaciones hechas sin internet.

Las **marcaciones** van solas. Las **personas** y los **rostros**, no: alguien tiene que sincronizar.

## ¿Cuándo sincronizar?

- RR. HH. **registró** a una persona o un rostro.
- RR. HH. **cambió** los grupos de este Kiosk.
- Alguien está registrado, pero el Kiosk **no lo reconoce**.

La primera vez, el Kiosk lo hace solo, justo después de [conectar el dispositivo](#pairing).

## Cómo sincronizar sin el código

1. En la pantalla de la cámara, toque el **logo**, en la esquina de arriba.
2. Toque **Sincronizar**.
3. Espere. Con mucha gente, puede tardar algunos minutos.
4. ¿Leyó **Colaboradores sincronizados**? Toque **Ok**.

Mientras la ventana está abierta, nadie puede [marcar](#punching). Elija una hora tranquila.

![El Kiosk trae las personas y los rostros](sync-running.png)

## Qué muestra la ventana

1. **Colaboradores:** cuántas personas son nuevas, cambiaron o salieron.
2. **Rostros:** cuántos rostros llegaron o salieron.
3. **Marca verde:** el dispositivo está igual al sistema.
4. **Ok:** cierra la ventana. Sola, se cierra en **45 segundos**.

![La ventana después de sincronizar, con los números del 1 al 4](sync-done.png)

## Sincronización no disponible

Alguien sincronizó hace poco. Sin el código, hay que esperar **5 minutos** entre una vez y otra. La ventana dice cuánto falta.

- **Ok:** la cierra. Intente después.
- **Desbloquear:** pide el código y deja hacerlo ahora.

![El aviso de que hay que esperar](sync-wait.png)

## Cómo sincronizar con el código

Abra los ajustes con el [Código de administrador](#admin) y toque las **tres rayitas**. El [menú](#settings) tiene dos botones:

- **Sincronizar Base de Datos de FaceAIds:** trae las personas y los rostros. **FaceAId** es el rostro registrado.
- **Sincronizar marcaciones:** envía ahora las marcaciones guardadas. Una **marcación** es cada vez que alguien marcó.

¿Lo hizo hace menos de 5 minutos? El Kiosk pregunta si de verdad quiere.

![La pregunta de sincronizar de nuevo](sync-confirm.png)

## ¿Qué es la Sincronización total?

**Borra** todos los rostros del dispositivo y trae todo de nuevo. Úsela solo si la normal no lo resolvió.

> **¡Cuidado!** Hasta que termine, el Kiosk **no reconoce a nadie**. Necesita una buena internet.

La **Sincronización total** solo aparece para quien usó el código. Se puede hacer cada **10 minutos**.

## ¿Las marcaciones ya se enviaron?

Después de **Sincronizar marcaciones**, aparece un aviso:

- **Marcaciones enviadas al servidor:** se fue todo.
- **Ninguna marcación pendiente:** no había nada que enviar.
- **…aún no llegó al servidor:** alguna marcación se quedó. El aviso dice por qué, como la falta de internet.

![El aviso de que una marcación aún no se envió](sync-pending.png)

> **¡Cuidado!** Una marcación guardada por más de **30 días** ya no se envía. Conecte el dispositivo a internet antes de eso.

## ¿No funcionó? Revise

- **No se pudo sincronizar:** el dispositivo está sin internet. Revise e intente de nuevo.
- **Sincronización cancelada:** alguien tocó **Cancelar**. Lo que ya llegó se queda. Hágalo de nuevo para traer el resto.
- **Sincronizó, pero no reconoce a la persona:** ¿su rostro está registrado? ¿Está en un **grupo** de este Kiosk? RR. HH. lo ve en el **Admin Web** o en el **App Admin**.
