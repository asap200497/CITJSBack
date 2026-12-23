import axios from 'axios';

const correiolog = {
    numero: process.env.CORREIONUMERO,
    dr: process.env.CORREIODR,
};

export const correiosService = {
    getCEP: async (cepentrada: string) => {
        try {
            const login = await axios.post(
                "https://api.correios.com.br/token/v1/autentica/contrato",
                correiolog,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    auth: {
                        username: process.env.CORREIOUSUARIO!,
                        password: process.env.CORREIOPASSWORD!,
                    },
                }
            );

            const response =  await axios.get("https://api.correios.com.br/cep/v2/enderecos/" + cepentrada, {
                headers: {
                    Authorization : `Bearer ${login.data.token}`
                }
            });
            return { 
                endereco: response.data.abreviatura,
                complemento: response.data.complemento,
                bairro: response.data.bairro,
                cidade: response.data.localidade,
                estado: response.data.uf,
                pais: "BR",
                cep: response.data.cep 

            };

        } catch (err) {
            
            console.error("Erro:", err.response?.data || err.message);
            return { ok: false, error: err.message };
        }
    },

    getCotacao: async (ceporigem: string, cepdestino: string) => {

        try {
            const login = await axios.post(
                "https://api.correios.com.br/token/v1/autentica/contrato",
                correiolog,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    auth: {
                        username: process.env.CORREIOUSUARIO!,
                        password: process.env.CORREIOPASSWORD!,
                    },
                }
            );

            const addr = "https://api.correios.com.br/preco/v1/nacional/03220?cepDestino=" + cepdestino
                + "&cepOrigem=" + ceporigem + "&psObjeto=300&tpObjeto=2&comprimento=20&largura=20&altura=20&servicosAdicionais=019&servicosAdicionais=001&vlDeclarado=200";
            const response =  await axios.get(addr,
            {
                headers: {
                    Authorization : `Bearer ${login.data.token}`
                }
            });
            return response.data;

        } catch (err) {
            
            console.error("Erro:", err.response?.data || err.message);
            return { ok: false, error: err.message };
        }

    },
};
