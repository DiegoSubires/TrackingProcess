export const MESES = (Date: Date): string => {
  const AÑO = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];
  return AÑO[Date.getMonth()];
};

export const DIA_SEMANA = (Date: Date): string => {
  const SEMANA = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo",
  ];
  return SEMANA[Date.getDay()];
};

function formatoDosDigitos(numero: number): string {
  return numero < 10 ? "0" + numero : numero.toString();
}

export const FECHA = (Date: Date): string => {
  const DIA = formatoDosDigitos(Date.getDate() + 1);
  const MES = formatoDosDigitos(Date.getMonth() + 1);
  const AÑO = Date.getFullYear().toString();
  return `${DIA}/${MES}/${AÑO}`;
};

export const HORA = (Date: Date): string => {
  const HORA = formatoDosDigitos(Date.getHours());
  const MINUTOS = formatoDosDigitos(Date.getMinutes());
  //const SEGUNDOS = formatoDosDigitos(Date.getSeconds());
  return `${HORA}:${MINUTOS}`;
};

/*function calculardiferencia(hora_inicio : string, hora_final : string){
  
  // Expresión regular para comprobar formato
  const formatohora = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
  
  // Si algún valor no tiene formato correcto sale
  if (!(hora_inicio.match(formatohora)
        && hora_final.match(formatohora))){
    return;
  }
  
  // Calcula los minutos de cada hora
  const minutos_inicio = hora_inicio.split(':')
    .reduce((p, c) => (parseInt(p) * 60 + parseInt(c))).toString();
  var minutos_final = hora_final.split(':')
    .reduce((p, c) => parseInt(p) * 60 + parseInt(c));
  
  // Si la hora final es anterior a la hora inicial sale
  if (minutos_final < minutos_inicio) return;
  
  // Diferencia de minutos
  var diferencia = minutos_final - minutos_inicio;
  
  // Cálculo de horas y minutos de la diferencia
  var horas = Math.floor(diferencia / 60);
  var minutos = diferencia % 60;
  
  $('#horas_justificacion_real').val(horas + ':'
    + (minutos < 10 ? '0' : '') + minutos);  
}
*/
