import { useEffect, useState } from "react";
import StudientVerification from "./StudientVerification";



function StudientCard() {
  const [rechecheIne, setRechercheIne] = useState("");
  const [etudiant, setEtudiant] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  console.log("la valeur de l'etudiant:",etudiant);

  function HandleChange(e) {
    setRechercheIne(e.target.value);
  }


  async function HandleApi() {
    const api = "https://api.parcoursupguinee.org/api/Student/GetStudentCardInfo/"+rechecheIne
    setIsLoading(true)
    try{
      const response = await fetch(api)
      const data = await response.json()
      console.log("voici les donnne rechercher ",data)
      console.log(typeof data)
      
      setEtudiant(data)
      setIsLoading(false)

    }catch(error){
      setIsLoading(false)
      setEtudiant(null)
      console.log(error);

    }
     
  }
  //appel api avec useEffet
  useEffect(()=>{
      HandleApi()
  },[])

  console.log(etudiant);

  return (
    <div className="flex flex-col h-screen w-full bg-gray-100 space-y-2">
      <div className="flex space-x-2 items-center justify-center mt-3">
        <input
          type="text"
          onChange={HandleChange}
          value={rechecheIne}
          className="outline-none ring-1 p-1 rounded-sm"
          placeholder="Rechercher ici..."
        />
        <button className="bg-blue-300 p-1.5 rounded-sm"
        onClick={HandleApi}
        >🔍</button>
      </div>

      <div className="flex flex-col items-center justify-center space-y-2">
        <h1 className="text-3xl font-bold text-blue-400">ParcourSup</h1>
        <p className="text-2xl text-blue-400">
          Verifiacation des Cartes Etudiants
        </p>
      </div> 
      {isLoading === true?(
        <div className="flex flex-col items-center justify-center space-y-2 mt-3">
          <span className="text-5xl font-bold text-blue-400">⏳</span>
          <p>Chargement...</p>
        </div>
      ):(
        <div>
          {etudiant === null ? (
        <div className="flex flex-col items-center justify-center space-y-2 mt-3">
          <span className="text-5xl font-bold text-blue-400">🔎</span>
          <p>veuillez fournir un ine valide</p>
        </div>
      ) : (
        <StudientVerification
          prenom={etudiant.fullName}
          iNE={etudiant.identifiantNationalEleve}
          Institution={etudiant.institution}
          Programme={etudiant.programme}
          Niveau={etudiant.niveau}
          Année={etudiant.anneeUniversitaire}
          isvalide={etudiant.isValid}
          validite={etudiant.startYear + "-" + etudiant.endYear}
        />
      )}
        </div>
      )}
      
    </div>
  );
}

export default StudientCard;
