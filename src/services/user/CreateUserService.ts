import prismaClient from "../../prisma"
import { hash } from 'bcryptjs'


interface UserRequest {
    name: string;
    email: string;
    password: string;
    logincount: number;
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


class CreateUserService {
    async execute(req2: any) {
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

        //const passwordHash = await hash( req.password, 8);
        //req.password = passwordHash;    

        const user = await prismaClient.user.create({
            data:req,
            select: {
                id: true,
                name: true,
                email: true
            }
        })

        return { user }
    }
}

export { CreateUserService } 