

$(document).ready(function () {

    $('.notificacion-menu').css('display', 'none');
    activarNotificacion();

    //Swal.fire('prueba', '', 'success');          
    obtenerNotificacion();
    NotificacionesPrestamos('Prestamos', 1);
    NotificacionesPacking('Packing', 1);
    NotiVencimientoPrestamos('Vencimiento', 1);

    setInterval(function () {
        // your code goes here...

        obtenerNotificacion();

    }, 30 * 1000);


    $("#divMensaje").hide();


    var lblNotificacionPrestamos = document.getElementById("lblNotificacionPrestamos");
    var lblNotificacionPacking = document.getElementById("lblNotificacionPacking");
    var lblNotiVencimientoPrestamos = document.getElementById("lblNotiVencimientoPrestamos");
    if (lblNotificacionPrestamos || lblNotificacionPacking || lblNotiVencimientoPrestamos) {
        lblNotificacionPrestamos.style.display = "none";
        lblNotificacionPacking.style.display = "none";
        lblNotiVencimientoPrestamos.style.display = "none";
    }

});


function activarNotificacion() {
    var bandera = 0;

    var arregloPermisos = [];

    $.ajax
        (
            {
                type: "POST",
                async: false,
                contentType: "application/json; charset=utf-8",
                url: "../Controlador/Traspasos.ashx?accion=PermisosTraspasos",
                dataType: "json",
                beforeSend: function () { $.showLoading(); },
                success: function (objResponse) {

                    if (objResponse.Procesado && objResponse.IdMensaje === 9) {
                        for (var i = 0; i < objResponse.Datos.length; i++) {

                            var item = objResponse.Datos[i].Objeto;
                            //idTraspaso = item.IdTraspaso;
                            arregloPermisos[i] = item.IdTipoTraspaso;


                        }
                    }
                },
                error: function (result) { EnviaMensajeError(result); },
                complete: function () { $.hideLoading(); }
            }
        );

    if(arregloPermisos.length > 0)
    {
        for (var i = 0; i < arregloPermisos.length; i++) 
        {
            switch (arregloPermisos[i])
             {
                case 1:
                    $('#tbGeneraTras').css('pointer-events', 'auto');
                    $('#tbGenerarTras').css('pointer-events', 'auto');
                    $('#tbGeneraTras').closest('li').css('display', 'inline-block');
                    break;
                case 2:
                    $('#tbRecibirTras').css('pointer-events', 'auto');
                    $('#tbRecepcionTras').css('pointer-events', 'auto');
                    $('#tbRecibirTras').closest('li').css('display', 'inline-block');

                    $('.notificacion-menu').css('display', 'flex');

                    break;
                case 3:
                    $('#tbSolicitud').css('pointer-events', 'auto');
                    $('#tbSolicitudes').css('pointer-events', 'auto');
                    $('#tbSolicitud').closest('li').css('display', 'inline-block');
                    break;
            }
        }
    }

    // $.ajax
    //     (
    //         {
    //             type: 'POST',
    //             async: false,
    //             contentType: "application/json; charset=utf-8",
    //             url: "../Controlador/Traspasos.ashx?accion=ActivaNotificacionTraspasos",
    //             //beforeSend: function () { $.showLoading(); },
    //             success: function(objResponse) 
    //             {
    //             if (objResponse.Procesado && objResponse.IdMensaje === 9) 
    //             {
    //                 for(var i = 0; i < objResponse.Datos.length; i++) 
    //                 {
    //                     var item = objResponse.Datos[i].Objeto;
    //                     if (item > 0)
    //                     bandera = parseInt(item);
    //                 }

    //             }


    //         }
    //     }
    // );
}

function obtenerNotificacion() {
    var contTraspasos = 0;
    $.ajax
        (
            {
                type: 'POST',
                async: false,
                contentType: "application/json; charset=utf-8",
                url: "../Controlador/Traspasos.ashx?accion=NotificacionTraspasos",
                //beforeSend: function () { $.showLoading(); },
                success: function (objResponse) {
                    if (objResponse.Procesado && objResponse.IdMensaje === 9) {
                        for (var i = 0; i < objResponse.Datos.length; i++) {
                            var item = objResponse.Datos[i].Objeto;
                            if (item > 0)
                                contTraspasos = parseInt(item);
                        }

                    }

                    if (contTraspasos > 0) {
                        $('#traspasosActivos').prop('href', '../Operaciones/Traspasos.aspx#tbRecibirTras');
                        $('#lblNumTraspasos').text('Usted tiene ' + contTraspasos + ' traspasos pendientes');
                        $('#numeroNotificacion').css('display', 'inherit');
                        $('#numeroNotificacion p').text(contTraspasos);
                    }
                    else {
                        $('#numeroNotificacion p').text(contTraspasos);
                        $('#numeroNotificacion').css('display', 'none');
                        $('#lblNumTraspasos').text('Usted tiene 0 traspasos pendientes');
                    }




                }
            }
        )
}

/* NOTIFICACIONES GENERAL PRESTAMOS */
function NotificacionesPrestamos(tipoNotificacion, clave) {

    var lblNotificacionPrestamos = document.getElementById("lblNotificacionPrestamos");
    var lblNotificacionPacking = document.getElementById("lblNotificacionPacking");
    if (lblNotificacionPrestamos || lblNotificacionPacking) {
        lblNotificacionPrestamos.style.display = "none";
        lblNotificacionPacking.style.display = "none";
    }

    var aes = ObtenerValor("Login", "AES");
    numeroPrestamos = 0;

    var filtro = {};
    filtro.Notificaciones = tipoNotificacion;
    filtro.Clave = clave;
    filtro.IdActivo = 1;

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/Notificaciones.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        success: function (objResponse) {
            if (objResponse.Procesado && objResponse.IdMensaje === 9) {
                for (var i = 0; i < objResponse.Datos.length; i++) {
                    var item = objResponse.Datos[i].Objeto;
                    if (item.Numero_Notificaciones > 0)
                        numeroPrestamos = parseInt(item.Numero_Notificaciones);
                }
            }
            if (numeroPrestamos > 0) {
                $('#lblNotificacionPrestamos').show();
                $('#prestamosActivos').prop('href', '../Operaciones/Prestamos.aspx#tbRecibirTras');
                $('#lblNotificacionPrestamos').text('Tiene ' + numeroPrestamos + ' Prestamos pendientes');
                $('#numeroNotificacion').css('display', 'inherit');
                $('#numeroNotificacion p').text(numeroPacking);
                if (numeroPrestamos > 9) {
                    $('#numeroNotificacion p').text('9+');
                }
            }
            //else {
            //    //$('#numeroNotificacion p').text(numeroPrestamos);
            //    //$('#numeroNotificacion').css('display', 'none');
            //    //$('#lblNotificacionPrestamos').text('No tiene prestamos pendientes');
            //}
        }
    });
}

/* NOTIFICACIONES GENERAL PACKING LIST */
function NotificacionesPacking(tipoNotificacion, clave) {
    var aes = ObtenerValor("Login", "AES");
    numeroPacking = 0;

    var filtro = {};
    filtro.Notificaciones = tipoNotificacion;
    filtro.Clave = clave;
    filtro.IdActivo = 1;

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/Notificaciones.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        success: function (objResponse) {
            if (objResponse.Procesado && objResponse.IdMensaje === 9) {
                for (var i = 0; i < objResponse.Datos.length; i++) {
                    var item = objResponse.Datos[i].Objeto;
                    if (item.Numero_Notificaciones > 0)
                        numeroPacking = parseInt(item.Numero_Notificaciones);
                }
            }
            if (numeroPacking > 0) {
                $('#lblNotificacionPacking').show();
                $('#packingActivos').prop('href', '../Operaciones/Prestamos.aspx#tbRecibirTras');
                $('#lblNotificacionPacking').text('Tiene ' + numeroPacking + ' Packing pendientes');
                $('#numeroNotificacion').css('display', 'inherit');
                $('#numeroNotificacion p').text(numeroPacking);
                if (numeroPrestamos > 9) {
                    $('#numeroNotificacion p').text('9+');
                }
            }
            //else {
            //    //$('#numeroNotificacion p').text(numeroPacking);
            //    //$('#numeroNotificacion').css('display', 'none');
            //    //$('#lblNotificacionPacking').text('No tiene packing pendientes');
            //}
        }
    });
}

/* NOTIFICACIONES GENERAL PRESTAMOS PRONTOS A VENCER */
function NotiVencimientoPrestamos(tipoNotificacion, clave) {
    var aes = ObtenerValor("Login", "AES");
    numeroPacking = 0;

    var filtro = {};
    filtro.Notificaciones = tipoNotificacion;
    filtro.Clave = clave;
    filtro.IdActivo = 1;

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/Notificaciones.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        success: function (objResponse) {
            if (objResponse.Procesado && objResponse.IdMensaje === 9) {
                for (var i = 0; i < objResponse.Datos.length; i++) {
                    var item = objResponse.Datos[i].Objeto;
                    if (item.Numero_Notificaciones > 0)
                        numeroPacking = parseInt(item.Numero_Notificaciones);
                }
            }
            if (numeroPacking > 0) {
                $('#lblNotiVencimientoPrestamos').show();
                $('#vencimientoPrestamos').prop('href', '../Operaciones/AltasyModificaciones.aspx#tbRecibirTras');
                $('#lblNotiVencimientoPrestamos').text('Tiene ' + numeroPacking + ' Prestamos Prontos a vencer ');
                $('#numeroNotificacion').css('display', 'inherit');
                $('#numeroNotificacion p').text(numeroPacking);
                if (numeroPrestamos > 9) {
                    $('#numeroNotificacion p').text('9+');
                }
            }
        }
    });
}

function TipoMoneda(inputNum) {

    // Lo convertimos en texto
    inputNum = inputNum.toString();
    // separamos en un array los valores antes y después del punto
    inputNum = inputNum.split('.');
    // evaluamos si existen decimales
    if (!inputNum[1]) {
        inputNum[1] = '00';
    }

    let separados

    // se calcula la longitud de la cadena
    if (inputNum[0].length > 3) {

        let uno = inputNum[0].length % 3;

        if (uno === 0) {
            separados = [];
        } else {
            separados = [inputNum[0].substring(0, uno)];
        }

        let posiciones = parseInt(inputNum[0].length / 3);

        for (let i = 0; i < posiciones; i++) {

            let pos = ((i * 3) + uno);
            separados.push(inputNum[0].substring(pos, (pos + 3)));

        }
    } else {
        separados = [inputNum[0]];
    }

    return '$' + separados.join(',') + '.' + inputNum[1].substring(0, 2);
};

function InicializaFechas() {
    $("#dtpFechaInicio").datepicker({
        language: "es",
        autoclose: true,
        todayHighlight: true
    });

    $("#dtpFechaFin").datepicker({
        language: "es",
        autoclose: true,
        todayHighlight: true
    });

    var fechaInicio = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    $("#dtpFechaInicio").datepicker().datepicker("setDate", fechaInicio);
    $("#dtpFechaFin").datepicker().datepicker("setDate", new Date());
}

function VerFechaEmpleado() {
    var date = new Date();
    date.setDate(date.getDate() - 1);

    $("#dtpVigenciaEmpleado").datepicker({
        language: "es",
        autoclose: true,
        todayHighlight: true,
        startDate: date
    
    });
}

function ComboBox(tipoComboBox, control, valorSeleccion) {

    var aes = ObtenerValor("Login", "AES");

    var filtro = {};
    filtro.ComboBox = tipoComboBox;
    filtro.IdActivo = 1;

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/ComboBox.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        dataType: "json",
        beforeSend: function () {
            $.showLoading();
        },
        success: function (objResponse) {

            //RespuestaObjeto(objResponse);

            if (objResponse.Procesado) {

                $(control).empty();
                if (objResponse.Datos.length === 0) {
                    $(control).append(new Option(objResponse.Mensaje, -1));
                }
                else {
                    $(control).append(new Option("-- SELECCIONAR --", -1));
                }

                if (objResponse.Datos.length === 1)
                    valorSeleccion = objResponse.Datos[0].Objeto.Id;

                for (var i = 0; i < objResponse.Datos.length; i++) {

                    var item = objResponse.Datos[i].Objeto;
                    $(control).append(new Option(item.Nombre, item.Id, item.Id == valorSeleccion, item.Id == valorSeleccion));
                }

            }
        },
        error: function (result) { EnviaMensajeError(result); },
        complete: function () {
            $.hideLoading();
        }
    });
}


function ComboBox(tipoComboBox, control, valorSeleccion, vigencia) {

    var aes = ObtenerValor("Login", "AES");

    var filtro = {};
    filtro.ComboBox = tipoComboBox;
    filtro.IdActivo = 1;
    filtro.Vigencia = vigencia;

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/ComboBox.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        dataType: "json",
        beforeSend: function () {
            $.showLoading();
        },
        success: function (objResponse) {

            //RespuestaObjeto(objResponse);

            if (objResponse.Procesado) {

                $(control).empty();
                if (objResponse.Datos.length === 0) {
                    $(control).append(new Option(objResponse.Mensaje, -1));
                }
                else {
                    $(control).append(new Option("-- SELECCIONAR --", -1));
                }


                if (objResponse.Datos.length === 1)
                    valorSeleccion = objResponse.Datos[0].Objeto.Id;

                for (var i = 0; i < objResponse.Datos.length; i++) {

                    var item = objResponse.Datos[i].Objeto;

                    if (item.IdString != null && item.IdString != "-1")
                        $(control).append(new Option(item.Nombre, item.IdString, item.IdString == valorSeleccion, item.IdString == valorSeleccion));
                    else
                        $(control).append(new Option(item.Nombre, item.Id, item.Id == valorSeleccion, item.Id == valorSeleccion));
                }

            }
        },
        error: function (result) { EnviaMensajeError(result); },
        complete: function () {
            $.hideLoading();
        }
    });
}


function ComboBoxHijo(tipoComboBox, control, valorSeleccion, padre) {

    $(control).empty();

    var aes = ObtenerValor("Login", "AES");

    var filtro = {};
    filtro.ComboBox = tipoComboBox;
    filtro.IdPadre = padre;
    filtro.IdActivo = 1;

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/ComboBox.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        dataType: "json",
        beforeSend: function () {
            $.showLoading();
        },
        success: function (objResponse) {

            //RespuestaObjeto(objResponse);

            if (objResponse.Procesado) {

                $(control).empty();
                if (objResponse.Datos.length === 0) {
                    $(control).append(new Option(objResponse.Mensaje, -1));
                }
                else {
                    $(control).append(new Option("-- SELECCIONAR --", -1));
                }


                if (objResponse.Datos.length === 1)
                    valorSeleccion = objResponse.Datos[0].Objeto.Id;

                for (var i = 0; i < objResponse.Datos.length; i++) {

                    var item = objResponse.Datos[i].Objeto;
                    $(control).append(new Option(item.Nombre, item.Id, item.Id == valorSeleccion, item.Id == valorSeleccion));
                }

            }
        },
        error: function (result) { EnviaMensajeError(result); },
        complete: function () {
            $.hideLoading();
        }
    });
}


function ComboBoxHijo(tipoComboBox, control, valorSeleccion, padre, vigencia) {

    $(control).empty();

    var aes = ObtenerValor("Login", "AES");

    var filtro = {};
    filtro.ComboBox = tipoComboBox;
    filtro.IdPadre = padre;
    filtro.IdActivo = 1;
    filtro.Vigencia = vigencia;

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/ComboBox.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        dataType: "json",
        beforeSend: function () {
            $.showLoading();
        },
        success: function (objResponse) {

            //RespuestaObjeto(objResponse);

            if (objResponse.Procesado) {

                $(control).empty();
                if (objResponse.Datos.length === 0) {
                    $(control).append(new Option(objResponse.Mensaje, -1));
                }
                else {
                    $(control).append(new Option("-- SELECCIONAR --", -1));
                }


                if (objResponse.Datos.length === 1)
                    valorSeleccion = objResponse.Datos[0].Objeto.Id;

                for (var i = 0; i < objResponse.Datos.length; i++) {

                    var item = objResponse.Datos[i].Objeto;
                    $(control).append(new Option(item.Nombre, item.Id, item.Id == valorSeleccion, item.Id == valorSeleccion));
                }

            }
        },
        error: function (result) { EnviaMensajeError(result); },
        complete: function () {
            $.hideLoading();
        }
    });
}


function MultiComboBox(tipoComboBox, controles, valorSeleccion) {

    var aes = ObtenerValor("Login", "AES");

    var filtro = {};
    filtro.ComboBox = tipoComboBox;
    filtro.IdActivo = 1;

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/ComboBox.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        dataType: "json",
        beforeSend: function () {
            $.showLoading();
        },
        success: function (objResponse) {

            //RespuestaObjeto(objResponse);

            if (objResponse.Procesado) {

                controles.forEach(function (control) {

                    $(control).empty();
                    if (objResponse.Datos.length === 0) {
                        $(control).append(new Option(objResponse.Mensaje, -1));
                        $(control).prop("disabled", true);
                    }
                    else {
                        $(control).append(new Option("-- SELECCIONAR --", -1));
                    }

                    if (objResponse.Datos.length === 1)
                        valorSeleccion = objResponse.Datos[0].Objeto.Id;

                    for (var i = 0; i < objResponse.Datos.length; i++) {

                        var item = objResponse.Datos[i].Objeto;
                        $(control).append(new Option(item.Nombre, item.Id, item.Id == valorSeleccion, item.Id == valorSeleccion));
                    }
                });

            }
        },
        error: function (result) { EnviaMensajeError(result); },
        complete: function () {
            $.hideLoading();
        }
    });
}

function MultiComboBox(tipoComboBox, controles, valorSeleccion, vigencia) {

    var aes = ObtenerValor("Login", "AES");

    var filtro = {};
    filtro.ComboBox = tipoComboBox;
    filtro.IdActivo = 1;
    filtro.Vigencia = vigencia;


    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/ComboBox.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        dataType: "json",
        beforeSend: function () {
            $.showLoading();
        },
        success: function (objResponse) {

            //RespuestaObjeto(objResponse);

            if (objResponse.Procesado) {

                controles.forEach(function (control) {

                    $(control).empty();
                    if (objResponse.Datos.length === 0) {
                        $(control).append(new Option(objResponse.Mensaje, -1));
                        $(control).prop("disabled", true);
                    }
                    else {
                        $(control).append(new Option("-- SELECCIONAR --", -1));
                    }

                    if (objResponse.Datos.length === 1)
                        valorSeleccion = objResponse.Datos[0].Objeto.Id;

                    for (var i = 0; i < objResponse.Datos.length; i++) {

                        var item = objResponse.Datos[i].Objeto;
                        $(control).append(new Option(item.Nombre, item.Id, item.Id == valorSeleccion, item.Id == valorSeleccion));
                    }
                });

            }
        },
        error: function (result) { EnviaMensajeError(result); },
        complete: function () {
            $.hideLoading();
        }
    });
}

function MultiComboBoxGroup(tipoComboBox, controles, valorSeleccion) {

    var aes = ObtenerValor("Login", "AES");

    var filtro = {};
    filtro.ComboBox = tipoComboBox;
    filtro.IdActivo = 1;

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/ComboBox.ashx",
        data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
        dataType: "json",
        beforeSend: function () {
            $.showLoading();
        },
        success: function (objResponse) {

            //RespuestaObjeto(objResponse);

            if (objResponse.Procesado) {

                controles.forEach(function (control) {

                    $(control).empty();
                    $(control).append(new Option("-- SELECCIONAR --", -1));


                    if (objResponse.Datos.length === 1)
                        valorSeleccion = objResponse.Datos[0].Objeto.Id;

                    for (var i = 0; i < objResponse.Datos.length; i++) {

                        var item = objResponse.Datos[i].Objeto;
                        if (item.IdPadre > 0) {
                            $(control).append(new Option(item.Nombre, item.Id, item.Id == valorSeleccion, item.Id == valorSeleccion));
                        }
                        else {
                            $(control).append('<optgroup label="' + item.Nombre + '">');
                        }
                    }
                });
            }
        },
        error: function (result) { EnviaMensajeError(result); },
        complete: function () {
            $.hideLoading();
        }
    });
}

function RespuestaObjeto(objResponse) {

    if (objResponse.Procesado) {
        switch (objResponse.IdMensaje) {

            case 0:
                // SIN MENSAJE
                break;

            case 8:
                EnviaMensaje(objResponse.Mensaje, "info");
                break;

            case 9:
                //GUARDADO CORRECTAMENTE
                EnviaMensaje(objResponse.Mensaje, "success");
                break;

            case 12:
                // NO VALIDO
                EnviaMensaje(objResponse.Mensaje, "warning");
                break;

            case 13:
                // SE ENVIO LA INFO
                //EnviaMensaje(objResponse.Mensaje, "success");
                LimpiarFiltros();
                break;

            case 20:
                // NO ES POSIBLE EDITAR, YA TIENE MOVIMIENTOS
                EnviaMensaje(objResponse.Mensaje, "warning");
                break;

            case 24:
                // EL REGISTRO YA EXISTE
                EnviaMensaje(objResponse.Mensaje, "warning");
                break;

            default:
                // OTROS
                EnviaMensaje(objResponse.Mensaje, "info");
                break;
        }
    }
    else {
        //Enviar LOG
        EnviaMensaje(objResponse.Mensaje, "danger");
        console.log(objResponse.Mensaje + ' - ' + objResponse.MensajeDB);

        if (objResponse.IdMensaje === 6) {
            if (window.location.href.indexOf('VentaArticulos') != -1)//if ($.contains(window.location.href, 'VentaArticulos'))//indexOf
                window.location = "../VentaArticulos/LoginVentas.aspx";
            else
                window.location = "../SesionExpirada.html";
        }
    }
}

function EnviaMensajeError(result) {
    EnviaMensaje('FUNCIONALIDAD DESACTIVADA POR EL MOMENTO.', "danger");
    console.log('ERROR AJAX: ' + result.status + ' - ' + result.statusText);
}
//function RevisaSesion(objResponse) {

//    if (objResponse.IdMensaje == 6) {
//        window.location = "../SesionExpirada.html";
//    }
//}

function EnviaMensaje(pMensaje, pTipo) {

    $("#divMensaje").addClass("alert-" + pTipo);
    $("#spanMensaje").html(pMensaje.toUpperCase());
    $("#divMensaje").show();

    window.setTimeout(function () {
        //$("#divMensaje").fadeTo(500, 0).slideUp(1000, function () {
        $("#divMensaje").hide();
        $("#divMensaje").removeClass("alert-" + pTipo);
        //    });
    }, 3000);
}

function ObtenerValor(servicio, accion) {

    var resultado;

    $.ajax({
        type: "GET",
        async: false,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/" + servicio + ".ashx?accion=" + accion,
        dataType: "json",
        success: function (response) {
            resultado = response;
        },
        error: function (result) {
            //EnviaMensajeError(result);
            resultado = "";
        }
    });

    return resultado;
}

function ObtenerValorParametro(parametro) {

    var resultado;

    var aes = ObtenerValor("Login", "AES");
    var filtro = {};
    filtro.Valor1 = parametro;

    $.ajax({
        type: "GET",
        async: false,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/Parametro.ashx?param=" + JSON.stringify(filtro).toString(),
        dataType: "json",
        success: function (response) {
            resultado = response;
        },
        error: function (result) {
            //EnviaMensajeError(result);
            resultado = "";
        }
    });

    return resultado;
}

function EtiquetaEstatus(item) {
    var etiqueta = "";
    switch (item.IdEstatus) {
        case 1:
            etiqueta = "<span class='label label-info'>" + item.Estatus + "</span>";
            break;
        case 2:
            etiqueta = "<span class='label label-primary'>" + item.Estatus + "</span>";
            break;
        case 3:
            etiqueta = "<span class='label label-success'>" + item.Estatus + "</span>";
            break;
        case 4:
            etiqueta = "<span class='label label-warning'>" + item.Estatus + "</span>";
            break;
        case 5:
            etiqueta = "<span class='label label-danger'>" + item.Estatus + "</span>";
            break;
        default:
            etiqueta = "<span class='label label-default'>" + item.Estatus + "</span>";
            break;
    }

    return etiqueta;
}

function EtiquetaActivo(item) {
    var etiqueta = "";
    switch (item.IdActivo) {
        case 0:
            etiqueta = "<span class='label label-danger'>" + item.Activo + "</span>";
            break;
        case 1:
            etiqueta = "<span class='label label-success'>" + item.Activo + "</span>";
            break;
        default:
            etiqueta = "<span class='label label-default'>" + item.Activo + "</span>";
            break;
    }

    return etiqueta;
}

function MuestraReporteDinamico(control, filtro) {

    if (parseInt($("#divPaginado")[0].dataset.finalizado) === 0) {

        var aes = ObtenerValor("Login", "AES");
        filtro.Pagina = $("#divPaginado")[0].dataset.pagina;

        $.ajax({
            type: "POST",
            async: true,
            contentType: "application/json; charset=utf-8",
            url: "../Controlador/Reporte.ashx?accion=Reportes",
            data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
            dataType: "json",
            beforeSend: function () { $.showLoading(); },
            success: function (objResponse) {
                RespuestaObjeto(objResponse);
                if (objResponse.Procesado) {
                    if (objResponse.Datos.length === 1) {
                        var objeto = objResponse.Datos[0].Objeto;
                        $("#divPaginado")[0].dataset.finalizado = objeto.Renglones === 0 ? 1 : 0;
                        $("#" + control + " > thead tr").empty();
                        $("#" + control + " > thead tr").append("<th>No.</th>");
                        for (var j = 0; j < objeto.Columnas; j++) {
                            $("#" + control + " > thead tr").append("<th>" + objeto.Titulo[j] + "</th>");
                        }
                        for (var i = 0; i < objeto.Renglones; i++) {
                            var item = objeto.Renglon[i].Registro;
                            $("#divPaginado")[0].dataset.renglon = parseInt($("#divPaginado")[0].dataset.renglon) + 1;
                            var html = "<tr>";
                            html += "<td>" + $("#divPaginado")[0].dataset.renglon + "</td>";
                            for (var h = 0; h < item.length; h++) {
                                html += "<td>" + item[h] + "</td>";
                            }
                            html += "</tr>";
                            $("#" + control + " > tbody").append(html);
                        }
                    }
                }
            },
            error: function (result) { EnviaMensajeError(result); },
            complete: function () { $.hideLoading(); }
        });
    }
}

function MuestraReporteDinamicoBoton(control, filtro, eventoClick) {

    if (parseInt($("#divPaginado")[0].dataset.finalizado) === 0) {

        var aes = ObtenerValor("Login", "AES");
        filtro.Pagina = $("#divPaginado")[0].dataset.pagina;

        $.ajax({
            type: "POST",
            async: true,
            contentType: "application/json; charset=utf-8",
            url: "../Controlador/Reporte.ashx?accion=Reportes",
            data: CryptoJS.AES.encrypt(JSON.stringify(filtro).toString(), aes).toString(),
            dataType: "json",
            beforeSend: function () { $.showLoading(); },
            success: function (objResponse) {
                RespuestaObjeto(objResponse);
                if (objResponse.Procesado) {
                    if (objResponse.Datos.length === 1) {
                        var objeto = objResponse.Datos[0].Objeto;
                        $("#divPaginado")[0].dataset.finalizado = objeto.Renglones === 0 ? 1 : 0;
                        $("#" + control + " > thead tr").empty();
                        $("#" + control + " > thead tr").append("<th class='hidden'>No.</th>");
                        $("#" + control + " > thead tr").append("<th class='thButton'></th>");
                        for (var j = 0; j < objeto.Columnas; j++) {
                            $("#" + control + " > thead tr").append("<th>" + objeto.Titulo[j] + "</th>");
                        }
                        for (var i = 0; i < objeto.Renglones; i++) {
                            var item = objeto.Renglon[i].Registro;
                            $("#divPaginado")[0].dataset.renglon = parseInt($("#divPaginado")[0].dataset.renglon) + 1;
                            var html = "<tr>";
                            html += "<td class='hidden'>" + $("#divPaginado")[0].dataset.renglon + "</td>";
                            var vBoton = "<button class='btn btn-default btn-block' type='button' onclick='" + eventoClick + "' data-tabla='" + JSON.stringify(item) + "' > <span class='glyphicon glyphicon-pencil'></span></button>";
                            html += "<td class='thButton'>" + vBoton + "</td>";
                            for (var h = 0; h < item.length; h++) {
                                html += "<td>" + item[h] + "</td>";
                            }
                            html += "</tr>";
                            $("#" + control + " > tbody").append(html);
                        }
                    }
                }
            },
            error: function (result) { EnviaMensajeError(result); },
            complete: function () { $.hideLoading(); }
        });
    }
}

function LogoutUsuario() {

    $.ajax({
        type: "POST",
        async: true,
        contentType: "application/json; charset=utf-8",
        url: "../Controlador/Login.ashx?accion=LogoutUsuario",
        dataType: "json",
        beforeSend: function () {
            $.showLoading();
        },
        success: function (objResponse) {

            if (objResponse.Procesado)
                window.location = objResponse.UrlDB;//window.location = "../Login.aspx";
            else {
                EnviaMensaje(objResponse.Mensaje, "warning");
                console.log(objResponse.Mensaje + ' - ' + objResponse.MensajeDB);
            }
        },
        error: function (result) { EnviaMensajeError(result); },
        complete: function () {
            $.hideLoading();
        }
    });

}
