import { useState } from 'react'


function App() {
    const [peso,set_peso_actual] = useState("");
    const [altura,set_altura] = useState("");
    const [edad,set_edad] = useState("");
    const [factor_de_actividad,set_factor_de_actividad] = useState("");
    const [resultado, set_resultado] = useState(null)
    const [Categoria, set_categoria] = useState("")
    
    const formula_de_calculo = (e) => {
      e.preventDefault();
      const calorias = (parseFloat(peso * 10)) +(parseFloat(altura)* 6.25) - (parseFloat(edad*5)) + (500 + parseFloat(factor_de_actividad)) 
      
      if (calorias > 2500){
        const Categoria = console.log('Superávit / Muy Alto')

      }

      if (calorias >= 2000 | calorias <= 2500){
        const Categoria= console.log("Mantenimiento Estándar")

      }

      if (calorias < 2000 ){
        const Categoria = console.log("Mantenimiento Estándar")

      }
      
      
      set_resultado({
        calorias,
        Categoria
        })
      } 
    
    
    
    
    return( 
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h3 className='mb-0'>
                  Calculadora de Calorías Diarias
                </h3>
              </div>
              <div className="card-body">
                <form onSubmit={formula_de_calculo}>
                
                <div className="mb-3">
                  <label className="form-label">
                    Peso actual en kg: 
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    value={peso}
                    onChange={(e) => set_peso_actual(e.target.value)}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label">
                    Altura en cm:
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    value={altura}
                    onChange={(e) => set_altura(e.target.value)}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label">
                    Edad en años:
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    value={edad}
                    onChange={(e) => set_edad(e.target.value)}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label">
                    Factor de actividad: 
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    value={factor_de_actividad}
                    onChange={(e) => set_factor_de_actividad(e.target.value)}
                  />
                </div>
                <div className="d-flex gap-2">

                  <button
                    type="submit"
                    className="btn btn-primary"
                    
                  >
                    Calcular
                  </button>

                </div>
                </form>
                
                {resultado && (

                <div className="mt-4">


                  <table className="table table-bordered">

                    <thead className="table-dark">
                      <tr>
                        <th>Valor Calorías Diarias</th>
                        <th>Categoría / Estado  </th>
                        <th>Color / Alerta Aplicada</th>
                      </tr>
                    </thead>

                    <tbody>

                      <tr>
                        <td>
                          {resultado.calorias.toLocaleString("es-CL")}
                        
                        </td>
                        <td>
                          {resultado.Categoria.toLocaleString("es-CL")}
                        </td>
                      </tr>

                      <tr>
                        <td>  </td>
                        
                      </tr>

                    </tbody>

                  </table>

                </div>

              )}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}
  
export default App
