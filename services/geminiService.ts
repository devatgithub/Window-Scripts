import { GoogleGenAI, Type } from "@google/genai";
import { ScriptOptions, GeneratedScript } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePowerShellScript = async (options: ScriptOptions): Promise<GeneratedScript> => {
  // Using gemini-3-pro-preview for complex coding tasks
  const modelId = "gemini-3-pro-preview";
  
  const prompt = `
    Act as a Senior Windows System Administrator. Write a robust, safe, and professional PowerShell script for Windows 11 (specifically optimizing a machine recently upgraded from Windows 10).
    
    The user has selected the following modules to include:
    - Clean Temporary Files (User & System): ${options.cleanTemp}
    - Remove 'Windows.old' folder (Post-upgrade cleanup): ${options.cleanWindowsOld}
    - Empty Recycle Bin: ${options.emptyRecycleBin}
    - Flush DNS Cache: ${options.flushDNS}
    - Storage Sense / Disk Cleanup (DISM/Component Store): ${options.optimizeStorage}
    - Remove Common Bloatware (safe list only): ${options.removeBloatware}
    - Disable Common Telemetry: ${options.disableTelemetry}
    - Update Installed Apps (via winget): ${options.updateApps}
    - Create System Restore Point (Critical Safety Step): ${options.createRestorePoint}

    Requirements:
    1. Start with a check for Administrator privileges. If not admin, exit with warning.
    2. Use 'Write-Host' with colors to indicate progress.
    3. Use 'Try...Catch' blocks for safety around critical operations.
    4. Provide comments explaining what each section does.
    5. The script should be non-interactive where possible (use -Force), but safe.
    6. Return the response in JSON format with two fields: "code" (the raw string of the ps1 script) and "explanation" (a brief summary of what was generated).
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            code: {
              type: Type.STRING,
            },
            explanation: {
              type: Type.STRING,
            },
          },
        },
        systemInstruction: "You are a PowerShell scripting expert. You output valid JSON containing a PowerShell script and an explanation.",
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    const json = JSON.parse(text);
    return {
      code: json.code || "# Error parsing code",
      explanation: json.explanation || "No explanation provided."
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate script. Please check your API key and try again.");
  }
};