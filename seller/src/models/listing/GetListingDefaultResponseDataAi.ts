import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingDefaultResponseDataAiInstructions,
  GetListingDefaultResponseDataAiInstructionsFromJSON,
  GetListingDefaultResponseDataAiInstructionsFromJSONTyped,
  GetListingDefaultResponseDataAiInstructionsToJSON,
} from './GetListingDefaultResponseDataAiInstructions.ts';
import {
  GetListingDefaultResponseDataAiTemplates,
  GetListingDefaultResponseDataAiTemplatesFromJSON,
  GetListingDefaultResponseDataAiTemplatesFromJSONTyped,
  GetListingDefaultResponseDataAiTemplatesToJSON,
} from './GetListingDefaultResponseDataAiTemplates.ts';

export interface GetListingDefaultResponseDataAi {
  tone: GetListingDefaultResponseDataAiToneEnum;
  length: GetListingDefaultResponseDataAiLengthEnum;
  /**
   * Fill with AI writes the optional details too (material, style, pattern, package…); off = the core fields only.
   */
  fillOptionalFields: boolean;
  instructions: GetListingDefaultResponseDataAiInstructions;
  /**
   * Named prompts the seller picks in Fill with AI.
   */
  templates: Array<GetListingDefaultResponseDataAiTemplates>;
}

export enum GetListingDefaultResponseDataAiToneEnum {
  Neutral = 'neutral',
  Friendly = 'friendly',
  Professional = 'professional',
  Humorous = 'humorous'
}/**
*/
export enum GetListingDefaultResponseDataAiLengthEnum {
  Standard = 'standard',
  Concise = 'concise'
}

export function GetListingDefaultResponseDataAiFromJSON(json: any): GetListingDefaultResponseDataAi {
  return GetListingDefaultResponseDataAiFromJSONTyped(json, false);
}

export function GetListingDefaultResponseDataAiFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingDefaultResponseDataAi {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tone': json['tone'],
    'length': json['length'],
    'fillOptionalFields': json['fillOptionalFields'],
    'instructions': GetListingDefaultResponseDataAiInstructionsFromJSON(json['instructions']),
    'templates': ((json['templates'] as Array<any>).map(GetListingDefaultResponseDataAiTemplatesFromJSON)),
  };
}

export function GetListingDefaultResponseDataAiToJSON(value?: GetListingDefaultResponseDataAi | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tone': value.tone,
    'length': value.length,
    'fillOptionalFields': value.fillOptionalFields,
    'instructions': GetListingDefaultResponseDataAiInstructionsToJSON(value.instructions),
    'templates': ((value.templates as Array<any>).map(GetListingDefaultResponseDataAiTemplatesToJSON)),
  };
}

