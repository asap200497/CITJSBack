import prismaClient from "../../prisma"
import { compare } from 'bcryptjs'
import { sign } from 'jsonwebtoken'


interface AuthRequest {
    login: string;
    password: string;
}

class AuthUserService {
    async execute({ login, password }: AuthRequest) {
   
        const user = await prismaClient.user.findFirst({
            where:{login: login},
            select:{
                id: true,
                name: true,
                login: true,
                password: true,
                email: true,
                grupos: { 
                    select: {
                        grupo: {
                            select: {
                                id: true
                            }
                        }
                    }
                }
            }
        })

        if (!user) {
            console.log("Usuario " + login + " invalido")
            throw new Error("Usuario/Senha Invalido");

        }   
        const passwordMatch = await compare(password,user.password);
        if (!passwordMatch) {
            console.log("Usuario " + login + " tentou senha invalida")

            throw new Error("usuario senha invaldo")
        }

        
        const token = sign( 
            { 
                name: user.name, 
                login: user.login,
                grupos: user.grupos,
                nome: user.name,
            }, process.env.JWT_SECRET,
            {
                subject: user.id,
                expiresIn: '1d'
            }
            
        )

        return { 
            id: user.id,
            name: user.name,
            login: user.login,
            token: token
         }
    }
}

export { AuthUserService }
