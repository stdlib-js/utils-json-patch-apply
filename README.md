<!--

@license Apache-2.0

Copyright (c) 2026 The Stdlib Authors.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

   http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

-->


<details>
  <summary>
    About stdlib...
  </summary>
  <p>We believe in a future in which the web is a preferred environment for numerical computation. To help realize this future, we've built stdlib. stdlib is a standard library, with an emphasis on numerical and scientific computation, written in JavaScript (and C) for execution in browsers and in Node.js.</p>
  <p>The library is fully decomposable, being architected in such a way that you can swap out and mix and match APIs and functionality to cater to your exact preferences and use cases.</p>
  <p>When you use stdlib, you can be absolutely certain that you are using the most thorough, rigorous, well-written, studied, documented, tested, measured, and high-quality code out there.</p>
  <p>To join us in bringing numerical computing to the web, get started by checking us out on <a href="https://github.com/stdlib-js/stdlib">GitHub</a>, and please consider <a href="https://opencollective.com/stdlib">financially supporting stdlib</a>. We greatly appreciate your continued support!</p>
</details>

# apply

[![NPM version][npm-image]][npm-url] [![Build Status][test-image]][test-url] [![Coverage Status][coverage-image]][coverage-url] <!-- [![dependencies][dependencies-image]][dependencies-url] -->

> Apply a [JSON Patch][json-patch] ([RFC 6902][rfc-6902]) to a document immutably and atomically.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

A JSON Patch is an array of operations, each of which references a target location within a document using a [JSON Pointer][json-pointer] ([RFC 6901][rfc-6901]). The following operations are supported:

-   `add`: add a value at the target location.
-   `remove`: remove the value at the target location.
-   `replace`: replace the value at the target location.
-   `move`: move the value at the `from` location to the target location.
-   `copy`: copy the value at the `from` location to the target location.
-   `assert`: assert that the value at the target location equals a specified value (i.e., the `test` operation defined in [RFC 6902][rfc-6902]).

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="installation">

## Installation

```bash
npm install @stdlib/utils-json-patch-apply
```

Alternatively,

-   To load the package in a website via a `script` tag without installation and bundlers, use the [ES Module][es-module] available on the [`esm`][esm-url] branch (see [README][esm-readme]).
-   If you are using Deno, visit the [`deno`][deno-url] branch (see [README][deno-readme] for usage intructions).
-   For use in Observable, or in browser/node environments, use the [Universal Module Definition (UMD)][umd] build available on the [`umd`][umd-url] branch (see [README][umd-readme]).

The [branches.md][branches-url] file summarizes the available branches and displays a diagram illustrating their relationships.

To view installation and usage instructions specific to each branch build, be sure to explicitly navigate to the respective README files on each branch, as linked to above.

</section>

<section class="usage">

## Usage

```javascript
var apply = require( '@stdlib/utils-json-patch-apply' );
```

#### apply( document, operations )

Applies a [JSON Patch][json-patch] to a document immutably and atomically.

```javascript
var doc = {
    'foo': 'bar'
};
var ops = [
    {
        'op': 'replace',
        'path': '/foo',
        'value': 'baz'
    },
    {
        'op': 'add',
        'path': '/qux',
        'value': 42
    }
];
var out = apply( doc, ops );
// returns { 'foo': 'baz', 'qux': 42 }

var bool = ( doc === out );
// returns false
```

The function accepts the following arguments:

-   **document**: source JSON document.
-   **operations**: array of JSON Patch operations.

If an operation fails, the function throws an error identifying the failed operation, and the input document is left untouched.

```javascript
var doc = {
    'foo': [ 1, 2, 3 ]
};
var ops = [
    {
        'op': 'add',
        'path': '/foo/-',
        'value': 4
    },
    {
        'op': 'assert',
        'path': '/foo/0',
        'value': 2
    }
];
try {
    apply( doc, ops );
} catch ( err ) {
    console.log( err.message );
}

console.log( doc );
// => { 'foo': [ 1, 2, 3 ] }
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The function validates the structure of the operations array before applying any operation (see [`@stdlib/utils-json-patch/validate`][@stdlib/utils/json-patch/validate]). The function validates each JSON Pointer when applying the corresponding operation.
-   Operations are applied sequentially in array order.
-   The function does **not** mutate the input document. Only objects and arrays along each target path are shallow-cloned. All other subtrees retain their original references (structural sharing).
-   As no operation mutates its input, the input document is left untouched when any operation fails (i.e., the patch is applied atomically).
-   If the operations array is empty or only contains `assert` operations, the function returns the input document.
-   `__proto__`, `constructor`, and `prototype` reference tokens are rejected in order to prevent prototype pollution.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var apply = require( '@stdlib/utils-json-patch-apply' );

var doc = {
    'title': 'Chart',
    'data': {
        'values': [ 1, 2, 3 ]
    }
};
var ops = [
    {
        'op': 'replace',
        'path': '/title',
        'value': 'Updated Chart'
    },
    {
        'op': 'add',
        'path': '/data/values/-',
        'value': 4
    },
    {
        'op': 'remove',
        'path': '/data/values/0'
    },
    {
        'op': 'copy',
        'from': '/data/values',
        'path': '/backup'
    },
    {
        'op': 'move',
        'from': '/title',
        'path': '/name'
    },
    {
        'op': 'assert',
        'path': '/name',
        'value': 'Updated Chart'
    }
];
var out = apply( doc, ops );
// returns { 'data': { 'values': [ 2, 3, 4 ] }, 'backup': [ 2, 3, 4 ], 'name': 'Updated Chart' }

ops = [
    {
        'op': 'replace',
        'path': '',
        'value': 'beep'
    },
    {
        'op': 'assert',
        'path': '',
        'value': 'beep'
    }
];
out = apply( doc, ops );
// returns 'beep'
```

</section>

<!-- /.examples -->

<!-- Section to include cited references. If references are included, add a horizontal rule *before* the section. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="references">

## References

-   [RFC 6902 - JavaScript Object Notation (JSON) Patch][rfc-6902]
-   [RFC 6901 - JavaScript Object Notation (JSON) Pointer][rfc-6901]

</section>

<!-- /.references -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->


<section class="main-repo" >

* * *

## Notice

This package is part of [stdlib][stdlib], a standard library for JavaScript and Node.js, with an emphasis on numerical and scientific computing. The library provides a collection of robust, high performance libraries for mathematics, statistics, streams, utilities, and more.

For more information on the project, filing bug reports and feature requests, and guidance on how to develop [stdlib][stdlib], see the main project [repository][stdlib].

#### Community

[![Chat][chat-image]][chat-url]

---

## License

See [LICENSE][stdlib-license].


## Copyright

Copyright &copy; 2016-2026. The Stdlib [Authors][stdlib-authors].

</section>

<!-- /.stdlib -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[npm-image]: http://img.shields.io/npm/v/@stdlib/utils-json-patch-apply.svg
[npm-url]: https://npmjs.org/package/@stdlib/utils-json-patch-apply

[test-image]: https://github.com/stdlib-js/utils-json-patch-apply/actions/workflows/test.yml/badge.svg?branch=main
[test-url]: https://github.com/stdlib-js/utils-json-patch-apply/actions/workflows/test.yml?query=branch:main

[coverage-image]: https://img.shields.io/codecov/c/github/stdlib-js/utils-json-patch-apply/main.svg
[coverage-url]: https://codecov.io/github/stdlib-js/utils-json-patch-apply?branch=main

<!--

[dependencies-image]: https://img.shields.io/david/stdlib-js/utils-json-patch-apply.svg
[dependencies-url]: https://david-dm.org/stdlib-js/utils-json-patch-apply/main

-->

[chat-image]: https://img.shields.io/badge/zulip-join_chat-brightgreen.svg
[chat-url]: https://stdlib.zulipchat.com

[stdlib]: https://github.com/stdlib-js/stdlib

[stdlib-authors]: https://github.com/stdlib-js/stdlib/graphs/contributors

[umd]: https://github.com/umdjs/umd
[es-module]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules

[deno-url]: https://github.com/stdlib-js/utils-json-patch-apply/tree/deno
[deno-readme]: https://github.com/stdlib-js/utils-json-patch-apply/blob/deno/README.md
[umd-url]: https://github.com/stdlib-js/utils-json-patch-apply/tree/umd
[umd-readme]: https://github.com/stdlib-js/utils-json-patch-apply/blob/umd/README.md
[esm-url]: https://github.com/stdlib-js/utils-json-patch-apply/tree/esm
[esm-readme]: https://github.com/stdlib-js/utils-json-patch-apply/blob/esm/README.md
[branches-url]: https://github.com/stdlib-js/utils-json-patch-apply/blob/main/branches.md

[stdlib-license]: https://raw.githubusercontent.com/stdlib-js/utils-json-patch-apply/main/LICENSE

[json-patch]: https://datatracker.ietf.org/doc/html/rfc6902

[json-pointer]: https://datatracker.ietf.org/doc/html/rfc6901

[rfc-6902]: https://datatracker.ietf.org/doc/html/rfc6902

[rfc-6901]: https://datatracker.ietf.org/doc/html/rfc6901

[@stdlib/utils/json-patch/validate]: https://github.com/stdlib-js/utils-json-patch-validate

</section>

<!-- /.links -->
