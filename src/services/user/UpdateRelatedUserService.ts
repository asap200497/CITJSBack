import prismaClient from "../../prisma"
import { compare, hash } from 'bcryptjs'

interface UserRequest {
    password: string;
    password2: string;
    password3: string;
    grupos: string[]; // array of grupo IDs
    [key: string]: any;
}

class UpdateRelatedUserService {


    async execute( id: string, req: any) {
   
    const data2 = {
            ...req,
    password: req.password,
    password2: req.password2,
    password3: req.password3,
    grupos: req.grupos

    };

    const { grupos } = req;


        if (data2.password && data2.password != "") {
                    const hashedPassword = await hash( data2. password, 8)
                    const usuarioatual = await prismaClient.user.findFirst({
                        where: {
                            id: id,
                            }
                    })
                   // console.log("atual" + usuarioatual.password);
                    const passwordMatch1 = await compare(data2.password, usuarioatual.password);
                    const passwordMatch2 = await compare(data2.password, usuarioatual.password2,);
                    const passwordMatch3 = await compare(data2.password, usuarioatual.password3);


                    if ( passwordMatch1 || passwordMatch2 || passwordMatch3 ) {
                            console.log("SENHA IGUAL ANTERIORES")

                            throw new Error("Nova senha invalida");
                        }
                        
                        const data3 = {
                            ...data2,
                            password: hashedPassword,
                            password2: usuarioatual.password,
                            password3: usuarioatual.password2,

                            };

                    const user2 = await prismaClient.user.update({
                        where: {
                            id: id
                        },
                        data: data3
                    
                    
                }); 
                return user2;

        } else
        {

            const user = await prismaClient.user.update({
                where: { id },
                data: {
                    ...data2,
                    grupos: {
                        deleteMany: {},
                        create: grupos.map((grupoId: string) => ({
                            grupo: { connect: { id: grupoId } }
                        }))
                    }
                },
                include: {
                    grupos: {
                        include: { grupo: true }
                    }
                }
            });

            return user ;

        }

    }
}

export { UpdateRelatedUserService }


