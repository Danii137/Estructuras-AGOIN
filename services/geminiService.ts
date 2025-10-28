
import { GoogleGenAI } from "@google/genai";
import { BeamInput, CalculationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getCalculationExplanation = async (
  inputs: BeamInput,
  result: CalculationResult
): Promise<string> => {
  const { recommendedProfile } = result;
  
  const prompt = `
    Eres un asistente de ingeniería experto en el Código Técnico de la Edificación (CTE) de España. 
    Un usuario ha utilizado una calculadora de predimensionado de vigas y ha obtenido el siguiente resultado. 
    Tu tarea es explicar el resultado de forma clara y concisa, como si se lo explicaras a un estudiante de arquitectura o ingeniería.

    **Datos de Entrada:**
    - Longitud de la viga (L): ${inputs.span} m
    - Carga permanente (Gk): ${inputs.permanentLoad} kN/m
    - Carga variable (Qk): ${inputs.variableLoad} kN/m
    - Calidad del acero: ${inputs.steelGrade}
    - Límite de flecha: ${inputs.deflectionLimit}
    - Tipo de perfil buscado: ${inputs.profileType}

    **Resultados del Cálculo:**
    - Módulo plástico requerido (Wply,req): ${result.requiredWply.toFixed(2)} cm³
    - Inercia requerida (Iy,req): ${result.requiredIy.toFixed(2)} cm⁴
    ${recommendedProfile ? `- Perfil recomendado: ${recommendedProfile.name}` : ''}
    ${result.error ? `- Error: ${result.error}`: ''}

    **Tu explicación debe incluir:**
    1.  **Resumen del Objetivo:** Brevemente, ¿qué se ha calculado?
    2.  **Estado Límite Último (ELU):** Explica por qué se necesita un Módulo Plástico (Wply) mínimo. Menciona la mayoración de cargas (1.35Gk + 1.50Qk) y cómo se relaciona con la resistencia a la flexión de la viga.
    3.  **Estado Límite de Servicio (ELS):** Explica por qué se necesita una Inercia (Iy) mínima. Relaciónalo con el límite de flecha (deformación) y las cargas sin mayorar (Gk + Qk), asegurando el confort y la funcionalidad.
    4.  **Selección del Perfil:** Si se encontró un perfil, explica que el perfil '${recommendedProfile?.name}' es el más ligero dentro de la familia ${inputs.profileType} que cumple AMBAS condiciones (resistencia y rigidez). Si no se encontró, explica brevemente por qué pudo haber pasado.
    5.  **Conclusión:** Termina con una nota sobre que esto es un predimensionado y siempre se requiere una verificación final por un profesional cualificado.

    Utiliza un tono didáctico y profesional. Formatea la respuesta usando markdown para que sea fácil de leer (títulos, negritas, listas).
    `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Error al contactar con el asistente de IA. Por favor, inténtelo de nuevo más tarde.";
  }
};