declare module 'mjml' {
  interface MJMLParsingOpts {
    validationLevel?: 'strict' | 'soft' | 'skip';
    minify?: boolean;
    beautify?: boolean;
    fonts?: { [key: string]: string };
    keepComments?: boolean;
    ignoreIncludes?: boolean;
    filePath?: string;
    mjmlConfigPath?: string;
    useMjmlConfigOptions?: boolean;
    preprocessors?: Array<(xml: string) => string>;
    juicePreserveTags?: object;
    juiceOptions?: object;
  }

  interface MJMLParseError {
    line: number;
    message: string;
    tagName: string;
    formattedMessage: string;
  }

  interface MJMLParseResults {
    html: string;
    errors: MJMLParseError[];
  }

  function mjml2html(input: string, options?: MJMLParsingOpts): MJMLParseResults;

  export default mjml2html;
}
