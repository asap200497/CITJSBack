-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "lastchange" TIMESTAMP(3),
    "logincount" INTEGER DEFAULT 0,
    "password2" TEXT,
    "password3" TEXT,
    "telefone1" TEXT,
    "telefone2" TEXT,
    "endereco" TEXT,
    "login" TEXT NOT NULL DEFAULT '',
    "trocarsenha" BOOLEAN,
    "cep" TEXT,
    "cidade" TEXT,
    "cpf" TEXT NOT NULL DEFAULT '',
    "estado" TEXT,
    "nome" TEXT,
    "pais" TEXT,
    "sobrenome" TEXT,
    "deleted" BOOLEAN NOT NULL DEFAULT false,
    "complemento" TEXT,
    "numero" TEXT,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categories" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "empresacategoria" (
    "id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "categoria_id" TEXT NOT NULL,
    "empresa_id" TEXT NOT NULL,

    CONSTRAINT "empresacategoria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "products" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "price" TEXT,
    "description" TEXT,
    "banner" TEXT,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "category_id" TEXT NOT NULL,
    "originalbanner" TEXT,
    "status" TEXT DEFAULT 'CRIADO',
    "ticket_id" TEXT,
    "precointernet" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "pesoestimado" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "pesoreal" DECIMAL(65,30) NOT NULL DEFAULT 0,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "priceproduct" (
    "id" TEXT NOT NULL,
    "product_id" TEXT NOT NULL,
    "nivel" INTEGER NOT NULL,
    "price" DECIMAL(65,30) NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "priceproduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ticket" (
    "id" TEXT NOT NULL,
    "numero" SERIAL NOT NULL,
    "descricao" TEXT,
    "banner" TEXT,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "originalbanner" TEXT,
    "usuario_id" TEXT NOT NULL,
    "working_id" TEXT,
    "status" TEXT DEFAULT 'CRIADO',

    CONSTRAINT "ticket_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mensagensticket" (
    "id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "mensagem" TEXT,
    "ticket_id" TEXT NOT NULL,

    CONSTRAINT "mensagensticket_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mensagensproduct" (
    "id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "mensagem" TEXT,
    "produto_id" TEXT NOT NULL,

    CONSTRAINT "mensagensproduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuariosgrupos" (
    "id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" TEXT NOT NULL,
    "grupo_id" TEXT NOT NULL,

    CONSTRAINT "usuariosgrupos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "grupo" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "grupo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "funcionalidadesgrupo" (
    "id" TEXT NOT NULL,
    "grupo_id" TEXT NOT NULL,
    "funcionalidade_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "funcionalidadesgrupo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "funcionalidades" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "super" BOOLEAN,
    "descricao" TEXT,

    CONSTRAINT "funcionalidades_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "permissoes" (
    "id" TEXT NOT NULL,
    "rota" TEXT NOT NULL,
    "funcionalidade_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "permissoes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "empresas" (
    "id" TEXT NOT NULL,
    "nomefantasia" TEXT,
    "razaosocial" TEXT,
    "cnpj" TEXT,
    "inscrestadual" TEXT,
    "inscrmunicipal" TEXT,
    "endereco" TEXT,
    "bairro" TEXT,
    "cidade" TEXT,
    "estado" TEXT,
    "cep" TEXT,
    "telefone" TEXT,
    "telefone2" TEXT,
    "deleted" BOOLEAN,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "complemento" TEXT,
    "numero" TEXT,
    "pais" TEXT,
    "tier_id" TEXT,
    "habilitada" BOOLEAN DEFAULT true,
    "nivel" INTEGER,
    "empresapai_id" TEXT,

    CONSTRAINT "empresas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contratos" (
    "id" TEXT NOT NULL,
    "numero" SERIAL NOT NULL,
    "empresa_id" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "vencimento" TIMESTAMP(3) NOT NULL,
    "ativo" BOOLEAN NOT NULL,

    CONSTRAINT "contratos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tiers" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "multiplicador" DECIMAL(65,30) NOT NULL,

    CONSTRAINT "tiers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tipoempresa" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "externo" BOOLEAN DEFAULT false,

    CONSTRAINT "tipoempresa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "empresatipo" (
    "id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tipo_id" TEXT NOT NULL,
    "empresa_id" TEXT NOT NULL,

    CONSTRAINT "empresatipo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuariosempresas" (
    "id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" TEXT NOT NULL,
    "empresa_id" TEXT NOT NULL,

    CONSTRAINT "usuariosempresas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "llavescifrado" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "class" TEXT,
    "type" INTEGER NOT NULL,
    "kcv" TEXT,
    "value" TEXT,
    "qty" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "llavescifrado_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "components" (
    "id" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "kcv" TEXT,
    "number" INTEGER NOT NULL,
    "llavecifrado_id" TEXT NOT NULL,

    CONSTRAINT "components_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "algoritmos" (
    "id" SERIAL NOT NULL,
    "algoritmo" TEXT NOT NULL,
    "keylen" INTEGER NOT NULL,
    "strlib" TEXT NOT NULL,

    CONSTRAINT "algoritmos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "jobs" (
    "id" TEXT NOT NULL,
    "status_id" INTEGER NOT NULL,
    "printer_id" TEXT NOT NULL,
    "readmag" BOOLEAN NOT NULL DEFAULT false,
    "hopper" INTEGER NOT NULL DEFAULT 1,
    "dataneeded" BOOLEAN NOT NULL DEFAULT false,
    "printdata" TEXT,
    "returnstring" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "jobs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "printers" (
    "id" TEXT NOT NULL,
    "controller_id" TEXT NOT NULL,
    "status_id" INTEGER NOT NULL DEFAULT 0,
    "identificator" TEXT NOT NULL,
    "printdevicename" TEXT NOT NULL,
    "manufacturer" TEXT,
    "modelo" TEXT,
    "ribbon" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "duplex" BOOLEAN NOT NULL DEFAULT false,
    "chip" BOOLEAN NOT NULL DEFAULT false,
    "bandamagnetica" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "pooled_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "printers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "machinecontroller" (
    "id" TEXT NOT NULL,
    "hostname" TEXT NOT NULL,
    "description" TEXT,
    "ip" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "machinecontroller_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "statusjob" (
    "id" INTEGER NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "statusjob_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "statusprinter" (
    "id" INTEGER NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "statusprinter_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_cpf_key" ON "users"("cpf");

-- CreateIndex
CREATE UNIQUE INDEX "printers_identificator_key" ON "printers"("identificator");

-- CreateIndex
CREATE UNIQUE INDEX "printers_controller_id_printdevicename_key" ON "printers"("controller_id", "printdevicename");

-- AddForeignKey
ALTER TABLE "empresacategoria" ADD CONSTRAINT "empresacategoria_categoria_id_fkey" FOREIGN KEY ("categoria_id") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "empresacategoria" ADD CONSTRAINT "empresacategoria_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "empresas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_ticket_id_fkey" FOREIGN KEY ("ticket_id") REFERENCES "ticket"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "priceproduct" ADD CONSTRAINT "priceproduct_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ticket" ADD CONSTRAINT "ticket_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ticket" ADD CONSTRAINT "ticket_working_id_fkey" FOREIGN KEY ("working_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mensagensticket" ADD CONSTRAINT "mensagensticket_ticket_id_fkey" FOREIGN KEY ("ticket_id") REFERENCES "ticket"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mensagensproduct" ADD CONSTRAINT "mensagensproduct_produto_id_fkey" FOREIGN KEY ("produto_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "usuariosgrupos" ADD CONSTRAINT "usuariosgrupos_grupo_id_fkey" FOREIGN KEY ("grupo_id") REFERENCES "grupo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "usuariosgrupos" ADD CONSTRAINT "usuariosgrupos_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "funcionalidadesgrupo" ADD CONSTRAINT "funcionalidadesgrupo_funcionalidade_id_fkey" FOREIGN KEY ("funcionalidade_id") REFERENCES "funcionalidades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "funcionalidadesgrupo" ADD CONSTRAINT "funcionalidadesgrupo_grupo_id_fkey" FOREIGN KEY ("grupo_id") REFERENCES "grupo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "permissoes" ADD CONSTRAINT "permissoes_funcionalidade_id_fkey" FOREIGN KEY ("funcionalidade_id") REFERENCES "funcionalidades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "empresas" ADD CONSTRAINT "empresas_tier_id_fkey" FOREIGN KEY ("tier_id") REFERENCES "tiers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "empresas" ADD CONSTRAINT "empresas_empresapai_id_fkey" FOREIGN KEY ("empresapai_id") REFERENCES "empresas"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "contratos" ADD CONSTRAINT "contratos_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "empresas"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "empresatipo" ADD CONSTRAINT "empresatipo_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "empresas"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "empresatipo" ADD CONSTRAINT "empresatipo_tipo_id_fkey" FOREIGN KEY ("tipo_id") REFERENCES "tipoempresa"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "usuariosempresas" ADD CONSTRAINT "usuariosempresas_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "empresas"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "usuariosempresas" ADD CONSTRAINT "usuariosempresas_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "llavescifrado" ADD CONSTRAINT "llavescifrado_type_fkey" FOREIGN KEY ("type") REFERENCES "algoritmos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "components" ADD CONSTRAINT "components_llavecifrado_id_fkey" FOREIGN KEY ("llavecifrado_id") REFERENCES "llavescifrado"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jobs" ADD CONSTRAINT "jobs_printer_id_fkey" FOREIGN KEY ("printer_id") REFERENCES "printers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jobs" ADD CONSTRAINT "jobs_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "statusjob"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "printers" ADD CONSTRAINT "printers_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "statusprinter"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "printers" ADD CONSTRAINT "printers_controller_id_fkey" FOREIGN KEY ("controller_id") REFERENCES "machinecontroller"("id") ON DELETE CASCADE ON UPDATE CASCADE;
