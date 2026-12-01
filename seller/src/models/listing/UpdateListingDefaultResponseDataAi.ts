import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingDefaultResponseDataAiInstructions,
  GetListingDefaultResponseDataAiInstructionsFromJSON,
  GetListingDefaultResponseDataAiInstructionsFromJSONTyped,
  GetListingDefaultResponseDataAiInstructionsToJSON,
} from './GetListingDefaultResponseDataAiInstructions.ts';

export interface UpdateListingDefaultResponseDataAi {
  tone: UpdateListingDefaultResponseDataAiToneEnum;
  length: UpdateListingDefaultResponseDataAiLengthEnum;
  /**
   * Fill with AI writes the optional details too (material, style, pattern, package…); off = the core fields only.
   */
  fillOptionalFields: boolean;
  instructions: GetListingDefaultResponseDataAiInstructions;
  /**
   * Named prompts the seller picks in Fill with AI.
   */
  templates: Array<{ [key: string]: any; }>;
}

export enum UpdateListingDefaultResponseDataAiToneEnum {
  Neutral = 'neutral',
  Friendly = 'friendly',
  Professional = 'professional',
  Humorous = 'humorous'
}/**
*/
export enum UpdateListingDefaultResponseDataAiLengthEnum {
  Standard = 'standard',
  Concise = 'concise'
}

export function UpdateListingDefaultResponseDataAiFromJSON(json: any): UpdateListingDefaultResponseDataAi {
  return UpdateListingDefaultResponseDataAiFromJSONTyped(json, false);
}

export function UpdateListingDefaultResponseDataAiFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingDefaultResponseDataAi {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tone': json['tone'],
    'length': json['length'],
    'fillOptionalFields': json['fillOptionalFields'],
    'instructions': GetListingDefaultResponseDataAiInstructionsFromJSON(json['instructions']),
    'templates': json['templates'],
  };
}

export function UpdateListingDefaultResponseDataAiToJSON(value?: UpdateListingDefaultResponseDataAi | null): any {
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
    'templates': value.templates,
  };
}

