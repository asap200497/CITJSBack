import prismaClient from "../../prisma"
import { hash } from 'bcryptjs'


interface UserRequest {
    name: string;
    email: string;
    password: string;
    logincount: number;
    grupos: [];
    [key: string]: any;
}

async function handleRequest(data: UserRequest) {
  const { password, ...rest } = data;

  // Do something with the password
  const hashedPassword = await hash( password, 8); // example "play"

  // Optionally return the new data (with modified password or removed)
  return {
    ...rest,             // all original fields except password
    password: hashedPassword, // add modified password back in
  };
}


class CreateRelatedUserService {
    async execute(req2: any, id:string) {      
        const req = await handleRequest(req2);
        if (!req.email) {
            throw new Error ("Email nao castrado");
        }

        const userAlreadyExists = await prismaClient.user.findFirst({
            where:{
               email: req.email 
            }
        })
        if (userAlreadyExists) {
            throw new Error("Usuario Ja existente")
        }
        const { grupos = [] , ...dados} = req;
        //const passwordHash = await hash( req.password, 8);
        //req.password = passwordHash;    
        var user = {id} ;
        try {
            const user2 = await prismaClient.user.create({
                data: { ...dados,
                    grupos: {
                        create: grupos.map((grupo_id) => ({
                            grupo: {
                                connect: {
                                    id:grupo_id,
                                }
                            }
                        }))
                    }
                }
            })
            user = user2;
        } catch(err) {
                console.log(err);
        }

         const relatedData = await prismaClient.usuarioEmpresa.findMany({
            where: { user_id: id },
            select: {
                empresa_id: true
            }
        });


        for (const ue of relatedData) {
            await prismaClient.usuarioEmpresa.create({
                data: {
                    user_id: user.id,
                    empresa_id: ue.empresa_id
                }
            });
        }
        return { user }
    }
}

export { CreateRelatedUserService } 
    

