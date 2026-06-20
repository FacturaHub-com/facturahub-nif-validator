# @facturahub/nif-validator

> Valida **NIF, DNI, NIE y CIF** españoles con el algoritmo oficial de la AEAT. TypeScript · 0 dependencias · MIT.

Validate Spanish tax IDs (NIF / DNI / NIE / CIF) with the official check-character algorithm.

## Instalación

```bash
npm i @facturahub/nif-validator
```

## Uso

```ts
import { isValidNIF, validateNIF } from '@facturahub/nif-validator';

isValidNIF('12345678Z');   // true  (DNI)
isValidNIF('X1234567L');   // true  (NIE)
isValidNIF('A58818501');   // true  (CIF)
isValidNIF('B00000000');   // false

validateNIF(' a-58818501 ');
// { valid: true, type: 'cif', normalized: 'A58818501' }
```

Acepta el valor con espacios, puntos o guiones — se normaliza solo.

## API

| Función | Devuelve | Qué hace |
|---|---|---|
| `isValidNIF(value)` | `boolean` | Valida cualquier ID fiscal (DNI/NIE/CIF) |
| `validateNIF(value)` | `{ valid, type, normalized }` | Valida y clasifica (`'dni' \| 'nie' \| 'cif' \| 'unknown'`) |
| `isValidDNI(value)` | `boolean` | Solo DNI/NIF de persona física |
| `isValidNIE(value)` | `boolean` | Solo NIE (X/Y/Z) |
| `isValidCIF(value)` | `boolean` | Solo CIF (entidades) |
| `normalize(value)` | `string` | Mayúsculas, sin espacios/puntos/guiones |
| `dniControlLetter(n)` | `string` | Letra de control de un número de 8 dígitos |

## Por qué existe

Al emitir una factura en España necesitas el NIF/CIF correcto del cliente: un dígito de control mal puesto se traduce en facturas rechazadas y problemas con Hacienda. Esta librería implementa los algoritmos oficiales (DNI, NIE y CIF) sin dependencias, para validarlo antes de emitir.

---

Hecho por [**FacturaHub**](https://facturahub.com?utm_source=npm&utm_medium=referral&utm_campaign=nif-validator) — facturación con IA para autónomos en España: emite **Verifactu**, lleva tu **IVA y Modelo 303** y factura por WhatsApp. Gratis.

¿Necesitas validar NIFs sin escribir código? Usa el [validador online gratis](https://facturahub.com?utm_source=npm&utm_medium=referral&utm_campaign=nif-validator).
