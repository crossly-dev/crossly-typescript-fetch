import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldSpaceResponseDataLayoutProps {
  model: string;
  position: Array<number>;
  rotationY: number;
  scale?: number | null;
}

export function GetWorldSpaceResponseDataLayoutPropsFromJSON(json: any): GetWorldSpaceResponseDataLayoutProps {
  return GetWorldSpaceResponseDataLayoutPropsFromJSONTyped(json, false);
}

export function GetWorldSpaceResponseDataLayoutPropsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceResponseDataLayoutProps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'model': json['model'],
    'position': json['position'],
    'rotationY': json['rotationY'],
    'scale': !exists(json, 'scale') ? undefined : json['scale'],
  };
}

export function GetWorldSpaceResponseDataLayoutPropsToJSON(value?: GetWorldSpaceResponseDataLayoutProps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'model': value.model,
    'position': value.position,
    'rotationY': value.rotationY,
    'scale': value.scale,
  };
}

