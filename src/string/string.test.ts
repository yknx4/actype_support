import { describe, it, expect } from "bun:test";
import "../index";

describe("String Extensions", () => {
  describe("capitalize", () => {
    it("should capitalize first character", () => {
      expect("hello".capitalize()).toBe("Hello");
    });

    it("should handle empty strings", () => {
      expect("".capitalize()).toBe("");
    });
  });

  describe("camelize", () => {
    it("should camelize with uppercase", () => {
      expect("hello_world".camelize()).toBe("HelloWorld");
    });

    it("should camelize with lowercase", () => {
      expect("hello_world".camelize(false)).toBe("helloWorld");
    });

    it("should handle dashes and spaces", () => {
      expect("hello-world test".camelize()).toBe("HelloWorldTest");
    });
  });

  describe("underscore", () => {
    it("should convert to underscore case", () => {
      expect("HelloWorld".underscore()).toBe("hello_world");
    });

    it("should replace dashes with underscores", () => {
      expect("hello-world".underscore()).toBe("hello_world");
    });
  });

  describe("dasherize", () => {
    it("should convert to dash case", () => {
      expect("HelloWorld".dasherize()).toBe("hello-world");
    });

    it("should replace underscores with dashes", () => {
      expect("hello_world".dasherize()).toBe("hello-world");
    });
  });

  describe("titleize", () => {
    it("should capitalize each word", () => {
      expect("hello world".titleize()).toBe("Hello World");
    });
  });

  describe("parameterize", () => {
    it("should create url-friendly string", () => {
      expect("hello world!".parameterize()).toBe("hello-world");
    });

    it("should support custom separator", () => {
      expect("hello world".parameterize("_")).toBe("hello_world");
    });
  });

  describe("truncate", () => {
    it("should truncate long strings", () => {
      expect("hello world".truncate(5)).toBe("he...");
    });

    it("should not truncate short strings", () => {
      expect("hi".truncate(5)).toBe("hi");
    });

    it("should support custom omission", () => {
      expect("hello world".truncate(5, { omission: "~" })).toBe("hell~");
    });
  });

  describe("squish", () => {
    it("should remove extra whitespace", () => {
      expect("hello  \n  world".squish()).toBe("hello world");
    });
  });

  describe("indent", () => {
    it("should indent lines", () => {
      const result = "hello\nworld".indent(2);
      expect(result).toBe("  hello\n  world");
    });

    it("should support custom indent string", () => {
      const result = "hello\nworld".indent(1, "-");
      expect(result).toBe("-hello\n-world");
    });
  });

  describe("humanize", () => {
    it("should convert to human readable", () => {
      expect("hello_world".humanize()).toBe("Hello world");
    });

    it("should support lowercase option", () => {
      expect("hello_world".humanize({ capitalize: false })).toBe("hello world");
    });
  });

  describe("reverse", () => {
    it("should reverse string", () => {
      expect("hello".reverse()).toBe("olleh");
    });
  });

  describe("isBlank", () => {
    it("should detect blank strings", () => {
      expect("".isBlank()).toBe(true);
      expect("  \n  ".isBlank()).toBe(true);
      expect("hello".isBlank()).toBe(false);
    });
  });

  describe("isPresent", () => {
    it("should detect present strings", () => {
      expect("hello".isPresent()).toBe(true);
      expect("".isPresent()).toBe(false);
    });
  });

  describe("pluralize", () => {
    it("should pluralize words", () => {
      expect("cat".pluralize()).toBe("cats");
      expect("box".pluralize()).toBe("boxes");
      expect("city".pluralize()).toBe("cities");
    });

    it("should handle count", () => {
      expect("cat".pluralize(1)).toBe("cat");
      expect("cat".pluralize(2)).toBe("cats");
    });

    it("should support inclusive option", () => {
      expect("cat".pluralize(2, true)).toBe("2 cats");
    });
  });

  describe("singularize", () => {
    it("should singularize words", () => {
      expect("cats".singularize()).toBe("cat");
      expect("boxes".singularize()).toBe("boxe");
      expect("cities".singularize()).toBe("citie");
    });
  });

  describe("tableize", () => {
    it("should convert class name to table name", () => {
      expect("User".tableize()).toBe("users");
      expect("AdminUser".tableize()).toBe("admin_users");
    });
  });

  describe("classify", () => {
    it("should convert table name to class name", () => {
      expect("users".classify()).toBe("User");
      expect("admin_users".classify()).toBe("AdminUser");
    });
  });

  describe("foreignKey", () => {
    it("should create foreign key name", () => {
      expect("User".foreignKey()).toBe("user_id");
      expect("User".foreignKey(false)).toBe("userid");
    });
  });
});
