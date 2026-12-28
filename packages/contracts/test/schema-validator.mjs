/**
 * Small, dependency-free validator for the JSON Schema subset used by v1 contracts.
 * The schemas remain standard JSON Schema Draft 2020-12 and can be consumed by
 * a full validator in downstream services. This test helper covers our authored keywords.
 */
export function validate(value, schema, path = "$") {
  const errors = [];
  const add = (message) => errors.push(`${path}: ${message}`);

  if (Object.prototype.hasOwnProperty.call(schema, "const") &&
      JSON.stringify(value) !== JSON.stringify(schema.const)) {
    add(`expected constant ${JSON.stringify(schema.const)}`);
  }
  if (schema.enum && !schema.enum.includes(value)) {
    add(`value ${JSON.stringify(value)} is not in enum`);
  }

  const validType = {
    object: value !== null && typeof value === "object" && !Array.isArray(value),
    array: Array.isArray(value),
    string: typeof value === "string",
    boolean: typeof value === "boolean",
    integer: Number.isInteger(value),
    number: typeof value === "number" && Number.isFinite(value)
  };
  if (schema.type && !validType[schema.type]) {
    add(`expected ${schema.type}`);
    return errors;
  }

  if (typeof value === "string") {
    if (schema.minLength !== undefined && value.length < schema.minLength) add("string shorter than minLength");
    if (schema.maxLength !== undefined && value.length > schema.maxLength) add("string longer than maxLength");
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) add("string does not match pattern");
    if (schema.format === "uuid" && !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) add("invalid UUID");
    if (schema.format === "date-time" && (!/^\d{4}-\d{2}-\d{2}T/.test(value) || Number.isNaN(Date.parse(value)))) add("invalid date-time");
  }
  if (typeof value === "number") {
    if (schema.minimum !== undefined && value < schema.minimum) add("number below minimum");
    if (schema.maximum !== undefined && value > schema.maximum) add("number above maximum");
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) add("array shorter than minItems");
    if (schema.maxItems !== undefined && value.length > schema.maxItems) add("array longer than maxItems");
    if (schema.items) value.forEach((item, index) => errors.push(...validate(item, schema.items, `${path}[${index}]`)));
  }
  if (validType.object) {
    for (const required of schema.required ?? []) {
      if (!Object.prototype.hasOwnProperty.call(value, required)) add(`missing required property ${required}`);
    }
    for (const [key, child] of Object.entries(value)) {
      if (!Object.prototype.hasOwnProperty.call(schema.properties ?? {}, key)) {
        if (schema.additionalProperties === false) add(`unknown property ${key}`);
        continue;
      }
      errors.push(...validate(child, schema.properties[key], `${path}.${key}`));
    }
  }
  return errors;
}
