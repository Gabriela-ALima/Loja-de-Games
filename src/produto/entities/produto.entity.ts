import { IsNotEmpty } from "class-validator";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({name: "tb_produtosGames"})
export class Produto{
    @PrimaryGeneratedColumn()
    id:number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome: string

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    descricao: string  
    
    @IsNotEmpty()
    @Column({ type: 'decimal', precision: 10, scale: 2 })
    preco: number

    @UpdateDateColumn()
    data: Date 

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "categoria_id" })
    categoria: Categoria
}