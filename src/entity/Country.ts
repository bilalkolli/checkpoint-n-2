import { BaseEntity, Entity, PrimaryGeneratedColumn, Column, Unique } from "typeorm";
import { ObjectType, Field, ID } from "type-graphql";

@ObjectType()@Entity()@Unique(["code"])
export class Country extends BaseEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id!: number;

  @Field()
  @Column()
  code!: string;

  @Field()
  @Column()
  name!: string;

  @Field()
  @Column()
  emoji!: string;

  @Field()
  @Column()
  continentCode!: string;
}
