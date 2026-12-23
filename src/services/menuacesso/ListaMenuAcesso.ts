import { NextFunction } from "express";
import prismaClient from "../../prisma"

interface Menu {
  grupos: {
    grupo: {
      id: string;
    }[]
  }

}


interface linemenu {
  perfil: string,
  menuperfil: {
    texto: string,
    link: string,
    submenu: {
      texto: string,
      link: string
    }[]
  }[]
}

let resources = [
  {
    restrito: ["SA"],
    name: "dashboard",
    list: "/signed/dashboard",
    icon: "DashboardOutlined",
    options: {
      label: "Dashboard",
    },
  },
  {
    restrito: ["DE", "SA", "SAC"],
    name: "dashboardcliente",
    list: "/signed/dashboard",
    icon: "DashboardOutlined",
    options: {
      label: "Dashboard",
    },
  },
  {
    restrito: ["SA"],
    name: "grupos",
    list: "/signed/grupos",
    create: "/signed/grupos/create",
    edit: "/signed/grupos/edit/:id",
    show: "/signed/grupos/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "TeamOutlined",
    options: {
      label: "Grupos",
      parent: "registros",
    },
  },
  {
    restrito: ["SA"],
    name: "contratos",
    list: "/signed/contratos",
    //                        create: "/signed/contratos/create",
    edit: "/signed/contratos/edit/:id",
    show: "/signed/contratos/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "TeamOutlined",
    options: {
      label: "Contratos",
      parent: "registros",
    },
  },
  {
    restrito: ["SA"],
    name: "usuario",
    list: "/signed/usuario",
    create: "/signed/usuario/create",
    edit: "/signed/usuario/edit/:id",
    show: "/signed/usuario/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "UserOutlined",
    options: {
      label: "Usuarios",
      parent: "registros",
    },
  },
  {
    restrito: ["SA"],
    name: "empresas",
    list: "/signed/empresas",
    create: "/signed/empresas/create",
    edit: "/signed/empresas/edit/:id",
    show: "/signed/empresas/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "BankOutlined",
    options: {
      label: "Empresas",
      parent: "registros",
    },
  },
  {
    restrito: ["SA"],
    name: "Materiales",
    list: "/signed/Materiales",
    create: "/signed/Materiales/create",
    edit: "/signed/Materiales/edit/:id",
    show: "/signed/Materiales/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "CreditCardOutlined",
    options: {
      label: "Produtos",
      parent: "registros",
    },
  },
  {
    restrito: ["SA"],
    name: "surcursales",
    list: "/signed/Materiales",
    create: "/signed/Materiales/create",
    edit: "/signed/Materiales/edit/:id",
    show: "/signed/Materiales/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "BankOutlined",
    options: {
      label: "Sucursales",
      parent: "registros",
    },
  },
  {
    restrito: ["SA", "SAC"],
    name: "usuario/related",
    list: "/signed/cadcliente/usuario",
    create: "/signed/cadcliente/usuario/create",
    edit: "/signed/cadcliente/usuario/edit/:id",
    show: "/signed/cadcliente/usuario/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "UserOutlined",
    options: {
      label: "Usuarios",
      parent: "registroscliente",
    },
  },
  {
    restrito: ["SA", "SAC"],
    name: "empresas/related",
    list: "/signed/cadcliente/empresas",
    create: "/signed/cadcliente/empresas/create",
    edit: "/signed/cadcliente/empresas/edit/:id",
    show: "/signed/cadcliente/empresas/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "BankOutlined",
    options: {
      label: "Empresas",
      parent: "registroscliente",
    },
  },
  {
    restrito: ["SA", "SAC"],
    name: "cmc",
    list: "/signed/cmc",
    create: "/signed/cmc/create",
    edit: "/signed/cmc/edit/:id",
    show: "/signed/cmc/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "BankOutlined",
    options: {
      label: "CMC",
    },
  },
  {
    restrito: ["SA", "SAC"],
    name: "printer",
    list: "/signed/printer",
    create: "/signed/printer/create",
    edit: "/signed/printer/edit/:id",
    show: "/signed/printer/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "BankOutlined",
    options: {
      label: "Impressoras",
    },
  }, {
    restrito: ["SA", "SAC"],
    name: "jobs",
    list: "/signed/jobs",
    //    create: "/signed/printer/create",
    //    edit: "/signed/printer/edit/:id",
    //    show: "/signed/printer/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "BankOutlined",
    options: {
      label: "Jobs",
    },
  },
  {
    restrito: ["SA", "SAC"],
    name: "Materiales/related",
    list: "/signed/cadcliente/Materiales",
    create: "/signed/cadcliente/Materiales/create",
    edit: "/signed/cadcliente/Materiales/edit/:id",
    show: "/signed/cadcliente/Materiales/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "AppstoreOutlined",
    options: {
      label: "Materiales",
      parent: "registroscliente",
    },
  },
  {
    restrito: ["SA"],
    name: "llaves",
    list: "/signed/llaves",
    create: "/signed/llaves/create",
    edit: "/signed/llaves/edit/:id",
    show: "/signed/llaves/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "AppstoreOutlined",
    options: {
      label: "Llaves",
      parent: "registros",
    },
  },
  {
    restrito: ["SAC"],
    name: "category",
    list: "/signed/cadcliente/categorias",
    create: "/signed/cadcliente/categorias/create",
    edit: "/signed/cadcliente/categorias/edit/:id",
    show: "/signed/cadcliente/categorias/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "TagsOutlined",
    options: {
      label: "Categorias",
      parent: "registroscliente",
    },
  },
  {
    restrito: ["SA", "SAC"],
    name: "registroscliente",
    meta: {
      label: "Cliente",
      icon: "ToolOutlined",
    },
  },
  {
    name: "tickets",
    meta: {
      label: "Tickets",
      icon: "ToolOutlined",

    },
  },
  {
    name: "designer",
    meta: {
      label: "Designer",
      icon: "ToolOutlined",
    },
  },
  {
    name: "comercial",
    meta: {
      label: "Comercial",
      icon: "ToolOutlined",
    },
  },
  {
    restrito: ["SAC"],
    name: "product/status/ANALISECLIENTE,APROVADO,ONLINE,REJEITADO",
    list: "/signed/cadprodutos/produto",
    create: "/signed/cadprodutos/produto/create",
    edit: "/signed/cadprodutos/produto/edit/:id",
    show: "/signed/cadprodutos/produto/show/:id",

    meta: {
      canDelete: true,
    },
    icon: "FormOutlined",
    options: {
      label: "Produtos",

    },
  },
  {
    restrito: ["CO"],
    name: "product/status/ONLINE",
    list: "/signed/comercial",
    create: "/signed/comercial/create",
    edit: "/signed/comercial/edit/:id",
    show: "/signed/comercial/show/:id",

    meta: {
      canDelete: true,
    },
    icon: "FormOutlined",
    options: {
      label: "Venda",
      parent: "comercial"
    },
  },
  {
    restrito: ["CO"],
    name: "order",
    list: "/signed/comercial/pedidos",
    show: "/signed/comercial/pedidos/show/:id",

    meta: {
      canDelete: true,
    },
    icon: "FormOutlined",
    options: {
      label: "pedidos",
      parent: "comercial"
    },
  },
  {
    restrito: ["DE"],
    name: "ticket/status/CRIADO",
    list: "/signed/ticketrevisor/status",
    show: "/signed/ticketrevisor/status/show/:id",

    meta: {
      canDelete: true,
    },
    icon: "FormOutlined",
    options: {
      label: "Criados",
      parent: "designer",
    },
  },
  {
    restrito: ["DE"],
    name: "ticket/status/ANALISEINTERNA",
    list: "/signed/ticketrevisor/tomado",
    show: "/signed/ticketrevisor/tomado/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "ToolOutlined",
    options: {
      label: "Em Analise",
      parent: "designer",
    },
  },


  {
    restrito: ["SA", "CO", "SAC", "FI"],
    name: "ticket/related/status/CRIADO",
    list: "/signed/ticket/ticket",
    create: "/signed/ticket/ticket/create",
    edit: "/signed/ticket/ticket/edit/:id",
    show: "/signed/ticket/ticket/show/:id",

    meta: {
      canDelete: true,
    },
    icon: "FormOutlined",
    options: {
      label: "Criados",
      parent: "tickets",
    },
  },
  {
    restrito: ["SA", "CO", "SAC", "FI"],
    name: "ticket/related/status/ANALISEINTERNA",
    list: "/signed/ticket/status",
    show: "/signed/ticket/status/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "ToolOutlined",
    options: {
      label: "Em analise",
      parent: "tickets",
    },
  },
  {
    restrito: ["SA", "CO", "SAC", "FI"],
    name: "ticket/related/status/FINALIZADO",
    list: "/signed/ticket/final",
    show: "/signed/ticket/final/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "CheckCircleOutlined",
    options: {
      label: "Completados",
      parent: "tickets",
    },
  }, ,
  {
    restrito: ["SA", "CO", "SAC", "FI"],
    name: "ticket/related/status/REJEITADO",
    list: "/signed/ticket/rejeitado",
    show: "/signed/ticket/rejeitado/show/:id",
    meta: {
      canDelete: true,
    },
    icon: "CloseCircleOutlined",
    options: {
      label: "Rejeitados",
      parent: "tickets",
    },
  },

];



class ListaMenuAcesso {
  async execute(grupos: { grupo: { id: string } }[]) {

    const grupoIds = grupos.map(g => g.grupo.id);

    const funcionalidades = await prismaClient.funcionalidades.findMany(
      {
        where: {
          gruposfuncionalidades: {
            some: {
              grupo_id: {
                in: grupoIds
              }
            }
          }
        }
      }

    )
    const funcios = funcionalidades.map((g) => g.nome);

    const filteredResources = resources
      .filter((item) => {
        if (!item.restrito) return true;
        return item.restrito.some((r) => funcios.includes(r));
      })
      .map(({ restrito, ...rest }) => rest);
    return filteredResources;


  }
}

export { ListaMenuAcesso }