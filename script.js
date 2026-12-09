let alumno = new Alumno("Paco","Lopez","2000-01-01","paco@gmail.com",8);
let convenio = new Convenio("10-10-2025","10-10-2027",alumno,560);
let empresa = new Empresa("Bastilipo",10,convenio);

console.log(JSON.stringify(empresa));