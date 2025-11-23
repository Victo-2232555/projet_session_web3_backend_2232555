/**
 * Tests unitaires de l’API Produits
 * 
 */

import insertUrlParams from "inserturlparams";
import { customDeepCompare } from "jet-validators/utils";

import ProduitsRepo from "@src/repos/produitsRepo";
import { ValidationError } from '@src/common/util/route-errors';
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import Paths from "./common/Paths";
import { parseValidationErr, TRes } from './common/util';
import { agent } from "./support/setup";
import { IProduit, Produit } from "@src/models/produits";
import jwt from "jsonwebtoken";
import ENV from "@src/common/constants/ENV";

const mockify = require("@jazim/mock-mongoose");

/******************************************************************************
                           Données de test simulées
******************************************************************************/
// Données bidon pour les auteurs (simulacre de GET)
const DB_PRODUITS: IProduit[] = [
  {
    id: "1",
    nom: "T-shirt coton bio",
    code: "TSH001",
    categorie: "Vêtements",
    description: "T-shirt 100% coton biologique",
    quantite: 50,
    seuilReapprovisionnement: 10,
    prixVente: 24.99,
    prixAchat: 12.5,
    fournisseur: "Textile Éco",
    ajoutePar: "671bb0f5c2d4e0f91a1a01a2",
    misAJourPar: "671bb0f5c2d4e0f91a1a01a2",
    urlImage: "",
    actif: true,
    tags: ["nouveauté"],
    dateAjout: new Date(),
    dateMiseAJour: new Date()
  },

  {
    id: "2",
    nom: "Chaussures AirFlex",
    code: "CHA001",
    categorie: "Chaussures",
    description: "Chaussures de sport légères",
    quantite: 20,
    seuilReapprovisionnement: 5,
    prixVente: 79.99,
    prixAchat: 50,
    fournisseur: "SportLine",
    ajoutePar: "671bb0f5c2d4e0f91a1a01a2",
    misAJourPar: "671bb0f5c2d4e0f91a1a01a2",
    urlImage: "",
    actif: true,
    tags: ["écoresponsable"],
    dateAjout: new Date(),
    dateMiseAJour: new Date()
  }
];

// Pour comparer sans tenir compte des dates
const compareProduits = customDeepCompare({
  onlyCompareProps: [
    "nom",
    "code",
    "categorie",
    "description",
    "quantite",
    "prixVente",
    "actif"
  ]
});

/******************************************************************************
                           Jeton JWT pour les tests
******************************************************************************/

// On génère un jeton de test valide avec la même clé secrète que le serveur
const TEST_TOKEN = jwt.sign(
  {
    courriel: "komivi.akakpo@silverpresta.com",
    role: "admin",
  },
  ENV.Jwtsecret as string,
  { expiresIn: "1200h" },
);

// Petite fonction utilitaire pour ajouter le header Authorization
function avecAuth(req: ReturnType<typeof agent.get>) {
  return req.set("Authorization", `Bearer ${TEST_TOKEN}`);
}

/******************************************************************************
                                 Les tests
******************************************************************************/

describe("produitsRouter", () => {

  /******************* Extraire tous les produits ********************/
  describe(`GET:${Paths.Produit.GetAll}`, () => {

    it("doit retourner tous les produits avec statut '${HttpStatusCodes.OK}' si réussi", async () => {
        const data = [...DB_PRODUITS];
        mockify(Produit).toReturn(data, "find");
        
        const res: TRes<{ produits: IProduit[] }> = await avecAuth(
          agent.get(Paths.Produit.GetAll),
        );
      expect(res.status).toBe(HttpStatusCodes.OK);
      expect(compareProduits(res.body.produits, DB_PRODUITS)).toBeTruthy();
    });
  });





});


