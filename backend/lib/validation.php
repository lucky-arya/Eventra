<?php
/**
 * EVENTRA — Input Validation Helpers
 * 
 * Server-side validation — never trust client input.
 */

class Validator
{
    private array $errors = [];
    private array $data;

    public function __construct(array $data)
    {
        $this->data = $data;
    }

    /**
     * Require a non-empty field.
     */
    public function required(string $field, string $label = ''): self
    {
        $label = $label ?: $field;
        if (!isset($this->data[$field]) || trim((string)$this->data[$field]) === '') {
            $this->errors[$field] = "$label is required.";
        }
        return $this;
    }

    /**
     * Validate email format.
     */
    public function email(string $field, string $label = ''): self
    {
        $label = $label ?: $field;
        if (!empty($this->data[$field]) && !filter_var($this->data[$field], FILTER_VALIDATE_EMAIL)) {
            $this->errors[$field] = "Please enter a valid email address.";
        }
        return $this;
    }

    /**
     * Validate phone format (basic: digits, +, spaces, dashes; 7-15 digits).
     */
    public function phone(string $field, string $label = ''): self
    {
        $label = $label ?: $field;
        if (!empty($this->data[$field])) {
            $digits = preg_replace('/\D/', '', $this->data[$field]);
            if (strlen($digits) < 7 || strlen($digits) > 15) {
                $this->errors[$field] = "Please enter a valid phone number.";
            }
        }
        return $this;
    }

    /**
     * Validate maximum string length.
     */
    public function maxLength(string $field, int $max, string $label = ''): self
    {
        $label = $label ?: $field;
        if (!empty($this->data[$field]) && mb_strlen($this->data[$field]) > $max) {
            $this->errors[$field] = "$label must be $max characters or less.";
        }
        return $this;
    }

    /**
     * Validate a date string (YYYY-MM-DD).
     */
    public function date(string $field, string $label = ''): self
    {
        $label = $label ?: $field;
        if (!empty($this->data[$field])) {
            $d = \DateTime::createFromFormat('Y-m-d', $this->data[$field]);
            if (!$d || $d->format('Y-m-d') !== $this->data[$field]) {
                $this->errors[$field] = "Please enter a valid date (YYYY-MM-DD).";
            }
        }
        return $this;
    }

    /**
     * Validate value is in an allowed list.
     */
    public function inList(string $field, array $allowed, string $label = ''): self
    {
        $label = $label ?: $field;
        if (!empty($this->data[$field]) && !in_array($this->data[$field], $allowed, true)) {
            $this->errors[$field] = "$label contains an invalid value.";
        }
        return $this;
    }

    /**
     * Validate integer within range.
     */
    public function intRange(string $field, int $min, int $max, string $label = ''): self
    {
        $label = $label ?: $field;
        if (isset($this->data[$field]) && $this->data[$field] !== '') {
            $val = filter_var($this->data[$field], FILTER_VALIDATE_INT);
            if ($val === false || $val < $min || $val > $max) {
                $this->errors[$field] = "$label must be between $min and $max.";
            }
        }
        return $this;
    }

    /**
     * Check if validation passed.
     */
    public function passes(): bool
    {
        return empty($this->errors);
    }

    /**
     * Get validation errors.
     */
    public function errors(): array
    {
        return $this->errors;
    }

    /**
     * Get a sanitised, trimmed value from the input data.
     */
    public function get(string $field, mixed $default = null): mixed
    {
        $value = $this->data[$field] ?? $default;
        return is_string($value) ? trim($value) : $value;
    }
}

