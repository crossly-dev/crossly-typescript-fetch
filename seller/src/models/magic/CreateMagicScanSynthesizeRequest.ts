import { exists, mapValues } from '../../runtime.ts';
export interface CreateMagicScanSynthesizeRequest {
  confirmedMatchKeys?: Array<string>;
  chosenPriceCents?: any | null;
  /**
   * Post-scan correction, applied to the write-up. Overrides the run's
   * pre-scan hint when both exist — see synthesize/seller-note.ts.
   */
  note?: string;
}

export function CreateMagicScanSynthesizeRequestFromJSON(json: any): CreateMagicScanSynthesizeRequest {
  return CreateMagicScanSynthesizeRequestFromJSONTyped(json, false);
}

export function CreateMagicScanSynthesizeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanSynthesizeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'confirmedMatchKeys': !exists(json, 'confirmedMatchKeys') ? undefined : json['confirmedMatchKeys'],
    'chosenPriceCents': !exists(json, 'chosenPriceCents') ? undefined : json['chosenPriceCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateMagicScanSynthesizeRequestToJSON(value?: CreateMagicScanSynthesizeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'confirmedMatchKeys': value.confirmedMatchKeys,
    'chosenPriceCents': value.chosenPriceCents,
    'note': value.note,
  };
}

