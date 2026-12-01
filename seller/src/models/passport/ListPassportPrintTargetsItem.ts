import { exists, mapValues } from '../../runtime.ts';
export interface ListPassportPrintTargetsItem {
  id: string;
  name: string;
  online: boolean;
  printers: Array<string>;
  defaultPrinter?: string | null;
  media: Array<string>;
  templates: Array<string>;
}

export function ListPassportPrintTargetsItemFromJSON(json: any): ListPassportPrintTargetsItem {
  return ListPassportPrintTargetsItemFromJSONTyped(json, false);
}

export function ListPassportPrintTargetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPassportPrintTargetsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'online': json['online'],
    'printers': json['printers'],
    'defaultPrinter': !exists(json, 'defaultPrinter') ? undefined : json['defaultPrinter'],
    'media': json['media'],
    'templates': json['templates'],
  };
}

export function ListPassportPrintTargetsItemToJSON(value?: ListPassportPrintTargetsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'online': value.online,
    'printers': value.printers,
    'defaultPrinter': value.defaultPrinter,
    'media': value.media,
    'templates': value.templates,
  };
}

