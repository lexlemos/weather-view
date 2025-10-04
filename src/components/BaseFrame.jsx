import React from 'react';
import { Button } from "@/components/ui/button"; 

// BaseFrame é um componente simples que recebe o conteúdo principal via props.children
export const BaseFrame = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
      
      {/* 1. HEADER */}
      <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-white/60">
        <div className="container mx-auto flex h-16 items-center px-4 md:px-8">
          
          {/* Título do Projeto */}
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Will It Rain on My Parade?
          </h1>
          
          {/*botão de Download (Desabilitado) */}
          <nav className="ml-auto flex items-center space-x-4">
             <Button variant="ghost" disabled>
                Download Data (CSV/JSON)
            </Button>
          </nav>
        </div>
      </header>

      {/* 2. CONTEÚDO PRINCIPAL*/}
      <main className="flex-1 container mx-auto p-4 md:p-8">
        {children}
      </main>

      {/* 3. RODAPÉ (CRÉDITOS) - CRÍTICO PARA SUBMISSÃO NASA */}
      <footer className="w-full border-t p-4 bg-white">
        <div className="container mx-auto text-center text-xs text-gray-600">
          Desafio NASA Space Apps Challenge | Dados de Observação da Terra: 
          <span className="font-semibold"> NASA GES DISC (MERRA-2, IMERG)</span> e <span className="font-semibold">CPTEC/INPE.</span>
          <br/>
          (Prioridade em Rigor Científico, Usabilidade e Acessibilidade)
        </div>
      </footer>
    </div>
  );
};