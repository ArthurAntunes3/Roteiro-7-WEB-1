/* eslint-disable react/prop-types */
/* eslint-disable react/function-component-definition */
/**
=========================================================
* Material Dashboard 2 React - v2.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDAvatar from "components/MDAvatar";
import MDBadge from "components/MDBadge";

// Images
import gustavo from "assets/images/Gustavo_Soares.png";
import pedro from "assets/images/Pedro_Vinicius.png";
import arthur from "assets/images/Arthur_Antunes.png";

export default function data() {
  const Aluno = ({ image, name, email }) => (
    <MDBox display="flex" alignItems="center" lineHeight={1}>
      <MDAvatar src={image} name={name} size="sm" />
      <MDBox ml={2} lineHeight={1}>
        <MDTypography display="block" variant="button" fontWeight="medium">
          {name}
        </MDTypography>
        <MDTypography variant="caption">{email}</MDTypography>
      </MDBox>
    </MDBox>
  );

  const Funcao = ({ title, description }) => (
    <MDBox lineHeight={1} textAlign="left">
      <MDTypography display="block" variant="caption" color="text" fontWeight="medium">
        {title}
      </MDTypography>
      <MDTypography variant="caption">{description}</MDTypography>
    </MDBox>
  );

  return {
    columns: [
      { Header: "aluno", accessor: "aluno", width: "45%", align: "left" },
      { Header: "função", accessor: "funcao", align: "left" },
      { Header: "status", accessor: "status", align: "center" },
      { Header: "entrada no projeto", accessor: "entrada_projeto", align: "center" },
      { Header: "ação", accessor: "acao", align: "center" },
    ],

    rows: [
      {
        aluno: (
          <Aluno
            image={pedro}
            name="Pedro Vinicius Ferreira Braz"
            email="pedro.braz@ccc.ufcg.edu.br"
          />
        ),
        funcao: <Funcao title="Líder" description="UFCG" />,
        status: (
          <MDBox ml={-1}>
            <MDBadge badgeContent="ativo" color="success" variant="gradient" size="sm" />
          </MDBox>
        ),
        entrada_projeto: (
          <MDTypography component="a" href="#" variant="caption" color="text" fontWeight="medium">
            10/03/2026
          </MDTypography>
        ),
        acao: (
          <MDTypography component="a" href="#" variant="caption" color="text" fontWeight="medium">
            Edit
          </MDTypography>
        ),
      },
      {
        aluno: (
          <Aluno
            image={gustavo}
            name="Gustavo da Silva Soares"
            email="gustavo.soares@ccc.ufcg.edu.br"
          />
        ),
        funcao: <Funcao title="Desenvolvedor Back-end" description="UFCG" />,
        status: (
          <MDBox ml={-1}>
            <MDBadge badgeContent="ativo" color="success" variant="gradient" size="sm" />
          </MDBox>
        ),
        entrada_projeto: (
          <MDTypography component="a" href="#" variant="caption" color="text" fontWeight="medium">
            10/03/2026
          </MDTypography>
        ),
        acao: (
          <MDTypography component="a" href="#" variant="caption" color="text" fontWeight="medium">
            Edit
          </MDTypography>
        ),
      },
      {
        aluno: (
          <Aluno
            image={arthur}
            name="Arthur Antunes Pinto Dantas Silva"
            email="arthur.silva@ccc.ufcg.edu.br"
          />
        ),
        funcao: <Funcao title="Desenvolvedor Front-end" description="UFCG" />,
        status: (
          <MDBox ml={-1}>
            <MDBadge badgeContent="ativo" color="sucess" variant="gradient" size="sm" />
          </MDBox>
        ),
        entrada_projeto: (
          <MDTypography component="a" href="#" variant="caption" color="text" fontWeight="medium">
            10/03/2026
          </MDTypography>
        ),
        acao: (
          <MDTypography component="a" href="#" variant="caption" color="text" fontWeight="medium">
            Edit
          </MDTypography>
        ),
      },
    ],
  };
}
