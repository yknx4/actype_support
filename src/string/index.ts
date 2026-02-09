declare global {
  interface String {
    /**
     * Capitalizes the first character of the string.
     */
    capitalize(): string;

    /**
     * Converts string to camelCase.
     * @param uppercase Whether to capitalize the first letter (PascalCase)
     */
    camelize(uppercase?: boolean): string;

    /**
     * Converts string to snake_case.
     */
    underscore(): string;

    /**
     * Converts string to dash-case (kebab-case).
     */
    dasherize(): string;

    /**
     * Capitalizes all words in the string (Title Case).
     */
    titleize(): string;

    /**
     * Replaces special characters with a separator.
     * @param separator Separator character (default: '-')
     */
    parameterize(separator?: string): string;

    /**
     * Truncates the string to a specified length.
     * @param length Maximum length
     * @param options Omission string and separator
     */
    truncate(length: number, options?: { omission?: string; separator?: string }): string;

    /**
     * Removes surrounding whitespace and condenses internal whitespace.
     */
    squish(): string;

    /**
     * Indents each line of the string.
     * @param count Number of times to repeat indent string
     * @param indent Indent string (default: ' ')
     */
    indent(count: number, indent?: string): string;

    /**
     * Makes an underscored string human readable.
     * @param options Options for capitalization
     */
    humanize(options?: { capitalize?: boolean }): string;

    /**
     * Reverses the string.
     */
    reverse(): string;

    /**
     * Checks if string is empty or whitespace only.
     */
    isBlank(): boolean;

    /**
     * Checks if string is not blank.
     */
    isPresent(): boolean;

    /**
     * Pluralizes the string.
     * @param count Count to determine plurality
     * @param inclusive Whether to include the count in result
     */
    pluralize(count?: number, inclusive?: boolean): string;

    /**
     * Singularizes the string.
     */
    singularize(): string;

    /**
     * Tries to find a constant with the name specified in the string.
     */
    constantize(): any;

    /**
     * Removes the rightmost segment from the constant expression in the string.
     */
    deconstantize(): string;

    /**
     * Removes the module part from the constant expression in the string.
     */
    demodulize(): string;

    /**
     * Creates the name of a table from a class name.
     */
    tableize(): string;

    /**
     * Create a class name from a plural table name.
     */
    classify(): string;

    /**
     * Creates a foreign key name from a class name.
     * @param separateClassNameAndId Whether to insert an underscore (true) or not (false)
     */
    foreignKey(separateClassNameAndId?: boolean): string;
  }
}

String.prototype.capitalize = function (): string {
  if (this.length === 0) return this.valueOf();
  return this.charAt(0).toUpperCase() + this.slice(1);
};

String.prototype.camelize = function (uppercase: boolean = true): string {
  const str = this.replace(/[-_\s](.)/g, (_, char) => char.toUpperCase());
  return uppercase ? str.charAt(0).toUpperCase() + str.slice(1) : str.charAt(0).toLowerCase() + str.slice(1);
};

String.prototype.underscore = function (): string {
  return this.replace(/([A-Z])/g, "_$1")
    .replace(/^_/, "")
    .replace(/[-\s]+/g, "_")
    .toLowerCase();
};

String.prototype.dasherize = function (): string {
  return this.underscore().replace(/_/g, "-");
};

String.prototype.titleize = function (): string {
  return this.replace(/\b\w/g, (char) => char.toUpperCase());
};

String.prototype.parameterize = function (separator: string = "-"): string {
  return this.toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, separator)
    .replace(new RegExp(`^${separator}|${separator}$`, "g"), "");
};

String.prototype.truncate = function (
  length: number,
  options?: { omission?: string; separator?: string }
): string {
  const { omission = "...", separator = "" } = options || {};

  if (this.length <= length) {
    return this.valueOf();
  }

  const truncatedLength = length - omission.length;

  if (separator) {
    const parts = this.substring(0, truncatedLength).split(separator);
    parts.pop();
    return parts.join(separator) + omission;
  }

  return this.substring(0, truncatedLength) + omission;
};

String.prototype.squish = function (): string {
  return this.trim().replace(/\s+/g, " ");
};

String.prototype.indent = function (count: number, indent: string = " "): string {
  const indentation = indent.repeat(count);
  return this.split("\n")
    .map((line) => (line.length === 0 ? line : indentation + line))
    .join("\n");
};

String.prototype.humanize = function (options?: { capitalize?: boolean }): string {
  const { capitalize: shouldCapitalize = true } = options || {};
  let result = this.underscore().replace(/_/g, " ");

  if (shouldCapitalize) {
    result = result.capitalize();
  }

  return result;
};

String.prototype.reverse = function (): string {
  return this.split("").reverse().join("");
};

String.prototype.isBlank = function (): boolean {
  return this.trim().length === 0;
};

String.prototype.isPresent = function (): boolean {
  return !this.isBlank();
};

String.prototype.pluralize = function (count?: number, inclusive: boolean = false): string {
  if (count === 1) {
    return this.valueOf();
  }

  let result = this.valueOf();

  if (this.endsWith("y")) {
    result = this.slice(0, -1) + "ies";
  } else if (this.endsWith("s") || this.endsWith("x") || this.endsWith("z")) {
    result = this + "es";
  } else if (this.endsWith("o")) {
    result = this + "es";
  } else {
    result = this + "s";
  }

  if (inclusive && count !== undefined) {
    return `${count} ${result}`;
  }

  return result;
};

String.prototype.singularize = function (): string {
  if (this.endsWith("ies")) {
    return this.slice(0, -3) + "y";
  } else if (this.endsWith("es")) {
    return this.slice(0, -2);
  } else if (this.endsWith("s")) {
    return this.slice(0, -1);
  }

  return this.valueOf();
};

String.prototype.constantize = function (): any {
  const parts = this.split("::");
  let obj: any = globalThis;

  for (const part of parts) {
    obj = obj[part];
    if (obj === undefined) {
      throw new Error(`${this} is not defined`);
    }
  }

  return obj;
};

String.prototype.deconstantize = function (): string {
  const lastIndex = this.lastIndexOf("::");
  return lastIndex === -1 ? this.valueOf() : this.substring(0, lastIndex);
};

String.prototype.demodulize = function (): string {
  const lastIndex = this.lastIndexOf("::");
  return lastIndex === -1 ? this.valueOf() : this.substring(lastIndex + 2);
};

String.prototype.tableize = function (): string {
  return this.underscore().pluralize();
};

String.prototype.classify = function (): string {
  return this.demodulize().singularize().camelize();
};

String.prototype.foreignKey = function (separateClassNameAndId: boolean = true): string {
  return this.underscore() + (separateClassNameAndId ? "_id" : "id");
};

export { };
