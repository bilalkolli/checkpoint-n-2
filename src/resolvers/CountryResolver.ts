import { Resolver, Mutation, Arg, Query } from "type-graphql";
import { Country } from "../entity/Country";
import { CountryInput } from "../inputs/CountryInput";

@Resolver(Country)
export class CountryResolver {

  @Mutation(() => Country)
  async createCountry(@Arg("data") data: CountryInput): Promise<Country> {
    const code = data.code.trim().toUpperCase();
    const continent = data.continentCode.trim().toUpperCase();

    const exists = await Country.findOneBy({ code });
    if (exists) {
      throw new Error("Ce pays existe déjà.");
    }

    const country = Country.create({
      code,
      name: data.name.trim(),
      emoji: data.emoji.trim(),
      continentCode: continent,
    });

    await country.save();
    return country;
  }

  @Query(() => [Country])
  async getAllCountries(): Promise<Country[]> {
    return Country.find({ order: { name: "ASC" } });
  }

  @Query(() => Country, { nullable: true })
  async getCountry(@Arg("code") code: string): Promise<Country | null> {
    return Country.findOneBy({ code: code.trim().toUpperCase() });
  }

  @Query(() => [Country])
  async getCountriesByContinent(@Arg("continentCode") continentCode: string): Promise<Country[]> {
    return Country.find({
      where: { continentCode: continentCode.trim().toUpperCase() },
      order: { name: "ASC" },
    });
  }
}
