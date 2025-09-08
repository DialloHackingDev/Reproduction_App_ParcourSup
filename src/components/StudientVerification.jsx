

function StudientVerification(props) {
    console.log("voici les prosps:",props);
    const {prenom,iNE,Institution,Programme,Niveau,Année,isvalide,validite} = props; 
    return ( 
        <div className="flex flex-col space-y-2 w-full max-w-md px-4">
        <div className="flex flex-col space-y-2">
          <h2 className="text-2xl font-bold text-red-500 border-b-2 border-red-500 pb-2">
            Information de l'etudiant
          </h2>
          <p>
            <span className="font-bold uppercase">prenom et nom:</span>{prenom}
          </p>
          <p>
            <span className="font-bold uppercase">iNE:</span>{iNE}
          </p>
        </div>
        <div className="flex flex-col space-y-2">
          <h2 className="text-2xl font-bold text-red-500 border-b-2 border-red-500 pb-2">
            Information sur l'institution
          </h2>
          <p>
            <span className="font-bold uppercase">Institution:</span>{Institution}
          </p>
          <p>
            <span className="font-bold uppercase">Programme:</span>{Programme}
          </p>
          <p>
            <span className="font-bold uppercase">Niveau:</span>{Niveau}
          </p>
          <p>
            <span className="font-bold uppercase">Année:</span>{Année}
          </p>
          {isvalide? (
            <div className="flex flex-col space-y-0.5 items-center justify-center">
              <span className="text-2xl font-bold text-green-600 rounded-full bg-green-600">
                ✔
              </span>
              <p className="text-2xl font-bold text-green-600">Carte Valide</p>
              <p className="text-2xl font-bold text-green-600">
                <span>validite:</span>{validite}
              </p>
            </div>
          ):(
            <div className="flex flex-col space-y-0.5 items-center justify-center">
              <span className="text-2xl font-bold text-red-600 rounded-full bg-red-600">
                ❌
              </span>
              <p className="text-2xl font-bold text-red-600">Carte invalide</p>
            </div>
          )}
        </div>
      </div>
        
     );
}

export default StudientVerification;