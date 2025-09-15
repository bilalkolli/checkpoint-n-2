import "reflect-metadata";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { buildSchema } from "type-graphql";
import { AppDataSource } from "./data-source";
import { CountryResolver } from "./resolvers/CountryResolver";

const PORT = 4000;

async function start() {
  await AppDataSource.initialize();

  const schema = await buildSchema({
    resolvers: [CountryResolver],
    validate: false,
  });

  const server = new ApolloServer({ schema });

  const { url } = await startStandaloneServer(server, { listen: { port: PORT } });
  console.log(`🚀 GraphQL prêt sur ${url}`);
}

start().catch((err) => {
  console.error("❌ Impossible de démarrer le serveur:", err);
  process.exit(1);
});