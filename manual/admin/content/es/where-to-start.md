# Por dónde empezar

Esta página muestra **el orden correcto** para registrar todo, hasta que las personas marquen. Cada caja del dibujo es una pantalla del sistema, menos la App clockin.it, que es de cada persona.

## El camino

Empiece arriba y siga las flechas. Haga clic en una caja para abrir su explicación.

<!-- only: wfs successfactors -->

Su empresa usa **{provider}**, otro sistema. El camino es el mismo, pero las cajas con **Viene de {provider}** llegan listas: en ellas, usted solo revisa.

<!-- end -->

<div class="flow">
<section class="flow-part">
<h3>Comienzo</h3>
<ol>
<li><a href="#holding">Grupo Empresarial</a> <span>La caja más grande. Todo está dentro de ella.</span> <em>Ya está listo</em></li>
</ol>
</section>
<section class="flow-part">
<h3>Dónde trabajan las personas</h3>
<ol>
<li><a href="#brand">Marca</a> <span>El nombre en el letrero de la tienda.</span> <em class="flow-you">Usted la crea</em></li>
<li><a href="#company">Compañía</a> <span>Quien contrata a las personas.</span>
<!-- only: system -->
<em class="flow-you">Usted la crea</em></li>
<!-- only: wfs successfactors -->
<em>Viene de {provider}</em></li>
<!-- end -->
<li><a href="#organizational-unit">Unidad Organizacional</a> <span>Una parte de la compañía.</span>
<!-- only: system -->
<em>La crea el soporte</em></li>
<!-- only: wfs successfactors -->
<em>Viene de {provider}</em></li>
<!-- end -->
<li><a href="#department">Departamento</a> <span>Una parte de la unidad.</span>
<!-- only: system -->
<em>Lo crea el soporte</em></li>
<!-- only: wfs successfactors -->
<em>Viene de {provider}</em></li>
<!-- end -->
</ol>
</section>
<section class="flow-part">
<h3>Quién trabaja</h3>
<ol>
<li><a href="#employee">Colaborador</a> <span>Cada persona que trabaja en la empresa.</span>
<!-- only: system -->
<em class="flow-you">Usted lo crea</em></li>
<!-- only: wfs successfactors -->
<em>Viene de {provider}</em></li>
<!-- end -->
<!-- only: system successfactors -->
<li class="flow-optional"><a href="#schedule">Escala</a> <span>Los días y las horas de trabajo.</span> <em>Si quiere</em></li>
<!-- only: wfs -->
<li><a href="#schedule">Escala</a> <span>Los días y las horas de trabajo.</span> <em>Viene de {provider} o usted la crea</em></li>
<!-- end -->
</ol>
</section>
<section class="flow-part">
<h3>La regla de marcaje</h3>
<ol>
<li class="flow-optional"><a href="#geofence">Valla Virtual</a> <span>El lugar donde se puede marcar.</span> <em>Si quiere</em></li>
<li><a href="#employees-group">Grupo de Colaboradores</a> <span>Dice cómo marcan las personas.</span> <em class="flow-you">Usted lo crea</em></li>
</ol>
</section>
<section class="flow-part">
<h3>Dónde marcar: uno de los dos, o los dos</h3>
<ol>
<li><a href="../app/?lang=es#sign-in">App clockin.it</a> <span>En el celular o en la computadora de cada uno.</span> <em>Cada persona entra</em></li>
<li data-or="o"><a href="#kiosk">Kiosk</a> <span>Un solo dispositivo, para todos.</span> <em class="flow-you">Usted lo crea</em></li>
</ol>
</section>
<section class="flow-part">
<h3>¡Listo!</h3>
<ol>
<li><a href="#punching">Marcajes</a> <span>Vea quién marcó, a qué hora y dónde.</span> <em>Solo mirar</em></li>
</ol>
</section>
</div>

## Antes de empezar

1. Abra el Admin Web. Vea cómo en [Entrar al sistema](#sign-in).
2. Cambie el Perfil a **Completo**, en el [Menú del usuario](#user-menu). En el Básico faltan botones, como Marca y Compañía.
3. En el menú de la izquierda, haga clic en **Registro**. Las pantallas del Admin Web están ahí.

![El menú de la izquierda en el Perfil Completo, con todos los botones](user-menu-left-full.png)

## Dónde trabajan las personas

Es como una caja dentro de otra. Por eso el orden importa: la Compañía necesita una Marca, y el Departamento necesita una Unidad Organizacional.

<!-- only: system -->

1. [Grupo Empresarial](#holding): ya existe cuando usted entra. No necesita cambiar nada en él para empezar.
2. [Marca](#brand): cree la primera. ¿Tiene más de un nombre de tienda? Cree una marca para cada uno.
3. [Compañía](#company): créela y elija su marca.
4. [Unidad Organizacional](#organizational-unit): pídala al **soporte de clockin.it**. Solo ellos la crean.
5. [Departamento](#department): pídalo al soporte también. Pida los dos **juntos**, para no esperar dos veces.

<!-- only: wfs successfactors -->

1. [Grupo Empresarial](#holding): ya existe cuando usted entra. No necesita cambiar nada en él para empezar.
2. [Marca](#brand): **no viene** de {provider}. ¿Necesita una más? Créela aquí.
3. [Compañía](#company): llega de {provider}. Revise su **marca** y su **zona horaria**: eso se elige aquí.
4. [Unidad Organizacional](#organizational-unit): llega de {provider}. Solo revísela.
5. [Departamento](#department): llega de {provider}. Solo revíselo.

<!-- end -->

## Quién trabaja

<!-- only: system -->

6. [Colaborador](#employee): registre a cada persona y elija dónde trabaja. Deje el **Registro de marcaje** en **Habilitado** para quien marca.
7. [Escala](#schedule): hágala si quiere que la persona vea sus horarios en la aplicación. Sin escala, ella marca igual.

> Registre **primero a los gerentes**. Así ya puede elegir el **Gerente** de las otras personas.

<!-- only: wfs successfactors -->

6. [Colaborador](#employee): las personas llegan de {provider}. Revise que el **Registro de marcaje** esté **Habilitado** para quien marca.
<!-- only: wfs -->
7. [Escala](#schedule): ¿viene de {provider}? Entonces aquí usted **solo mira**: para cambiarla, cámbiela en {provider}. ¿No viene? **Usted la crea** aquí. Sin escala, la persona marca igual.
<!-- only: successfactors -->
7. [Escala](#schedule): hágala si quiere que la persona vea sus horarios en la aplicación. Sin escala, ella marca igual.

<!-- end -->

## La regla de marcaje

8. [Valla Virtual](#geofence): hágala si las personas solo pueden marcar en un lugar. Va **antes** del grupo, porque la valla se elige en el grupo.
9. [Grupo de Colaboradores](#employees-group): cree un grupo y active la forma de marcar: **Marcaje Web**, **Marcaje en Dispositivo Individual** (el celular de la persona) o **Marcaje en Kiosk**.

¿Hizo una valla? En el grupo, elija **las dos cosas**: la valla, en **Cercas Virtuales**, y lo que pasa fuera de ella, en **Modo de ubicación**. Si falta una, la valla no funciona.

¿La regla es igual para todos? Haga un solo grupo, del tipo **Todo Grupo Empresarial**.

> **¡Cuidado!** No se salte el paso 9. Al comienzo, todo está **desactivado**: sin una regla, **nadie marca**, aunque todo esté registrado.

## Dónde marcar

10. [App clockin.it](../app/?lang=es#sign-in): cada persona entra con su cuenta, en el celular o en el navegador. La primera vez, ella crea su contraseña. El código llega al **correo** que está en su registro.
11. [Kiosk](#kiosk): cree el Kiosk, elija el **grupo** del paso 9 y conecte el dispositivo. Registre también el **rostro** de cada persona: así él sabe quién es.

## ¿Funcionó?

12. [Marcajes](#punching): pida a una persona que marque y busque su nombre en la lista. ¿Apareció? ¡Todo está listo!

¿Quiere ver quién todavía no marcó? Abra el [Informe de Marcación](#punching-report).

## ¿Llegó algo nuevo? No empiece de nuevo

<!-- only: system -->

- **Una persona nueva:** haga solo el paso 6. Si el lugar donde trabaja ya tiene un grupo, la regla ya vale para ella. ¿Marca en el Kiosk? Registre también su **rostro**.
- **Un departamento nuevo:** empiece en el paso 5.
- **Una compañía nueva:** empiece en el paso 3.
- **Un dispositivo más:** haga solo el paso 11.

<!-- only: wfs successfactors -->

- **Una persona nueva:** llega de {provider}. Si el lugar donde trabaja ya tiene un grupo, la regla ya vale para ella. ¿Marca en el Kiosk? Registre también su **rostro**.
- **Una compañía nueva:** llega de {provider}. Revise la marca y la zona horaria, en el paso 3, y la regla, en el paso 9.
- **Un dispositivo más:** haga solo el paso 11.

<!-- end -->

## ¿La persona no puede marcar? Revise

- ¿Su **Registro de marcaje** está **Habilitado**? Vea el paso 6.
- ¿Su regla está **activa**? Vea el paso 9. ¿Lo está, y aun así no marca? Mire el [Grupo Empresarial](#holding): lo que está configurado allí le gana al grupo.
- ¿Ella, su departamento, su unidad y su compañía están **activos**?
- ¿Es en el Kiosk? Ella necesita estar en el **grupo** del Kiosk y tener el **rostro** registrado. Vea en [Kiosk](#kiosk).
