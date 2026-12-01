import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemWaves {
  position: number;
  releaseAt: string;
  units: number;
  releasedAt?: string | null;
  sold: number;
}

export function ListBrandingDropsItemWavesFromJSON(json: any): ListBrandingDropsItemWaves {
  return ListBrandingDropsItemWavesFromJSONTyped(json, false);
}

export function ListBrandingDropsItemWavesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemWaves {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'position': json['position'],
    'releaseAt': json['releaseAt'],
    'units': json['units'],
    'releasedAt': !exists(json, 'releasedAt') ? undefined : json['releasedAt'],
    'sold': json['sold'],
  };
}

export function ListBrandingDropsItemWavesToJSON(value?: ListBrandingDropsItemWaves | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'position': value.position,
    'releaseAt': value.releaseAt,
    'units': value.units,
    'releasedAt': value.releasedAt,
    'sold': value.sold,
  };
}

