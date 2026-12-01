import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiCopyRequest {
  action: CreateAiCopyRequestActionEnum;
  kind: string;
  facts?: { [key: string]: any; };
  current?: string | null;
  tone?: CreateAiCopyRequestToneEnum;
  variants?: number;
  maxChars?: number;
}

export enum CreateAiCopyRequestActionEnum {
  AdsCopy = 'ads-copy',
  BrandingCopy = 'branding-copy',
  PolicyWording = 'policy-wording',
  LookbookCopy = 'lookbook-copy',
  EmailCopy = 'email-copy'
}/**
*/
export enum CreateAiCopyRequestToneEnum {
  Minimal = 'minimal',
  Friendly = 'friendly',
  Professional = 'professional',
  Playful = 'playful'
}

export function CreateAiCopyRequestFromJSON(json: any): CreateAiCopyRequest {
  return CreateAiCopyRequestFromJSONTyped(json, false);
}

export function CreateAiCopyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiCopyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'kind': json['kind'],
    'facts': !exists(json, 'facts') ? undefined : json['facts'],
    'current': !exists(json, 'current') ? undefined : json['current'],
    'tone': !exists(json, 'tone') ? undefined : json['tone'],
    'variants': !exists(json, 'variants') ? undefined : json['variants'],
    'maxChars': !exists(json, 'maxChars') ? undefined : json['maxChars'],
  };
}

export function CreateAiCopyRequestToJSON(value?: CreateAiCopyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'kind': value.kind,
    'facts': value.facts,
    'current': value.current,
    'tone': value.tone,
    'variants': value.variants,
    'maxChars': value.maxChars,
  };
}

