import"../chunks/DsnmJJEf.js";import{i as B,h as _,C as v,H as u,a as U,D as j,E as q,s as I,b as k}from"../chunks/C-zxg7TS.js";import{p as R,o as W,s as e,f as g,a,b as Z,c as V,d as r,n as f,r as G}from"../chunks/DGxd7hEC.js";import{H as b}from"../chunks/Ctcak5gW.js";const x='{"title":"BARThez","local":"barthez","sections":[{"title":"BarthezTokenizer","local":"transformers.BarthezTokenizer","sections":[],"depth":2}],"depth":1}';var C=r('<meta name="hf:doc:metadata"/>'),X=r("<!> <!>",1),E=r(`<p></p> <p><em>This model was published in HF papers on 2020-10-23 and contributed to Hugging Face Transformers on 2020-11-27.</em></p> <!> <!> <p><a href="https://huggingface.co/papers/2010.12321" rel="nofollow">BARThez</a> is a <a href="./bart">BART</a> model designed for French language tasks. Unlike existing French BERT models, BARThez includes a pretrained encoder-decoder, allowing it to generate text as well. This model is also available as a multilingual variant, mBARThez, by continuing pretraining multilingual BART on a French corpus.</p> <p>You can find all of the original BARThez checkpoints under the <a href="https://huggingface.co/collections/dascim/barthez-670920b569a07aa53e3b6887" rel="nofollow">BARThez</a> collection.</p> <blockquote class="tip"><p>This model was contributed by <a href="https://huggingface.co/moussakam" rel="nofollow">moussakam</a>.
Refer to the <a href="./bart">BART</a> docs for more usage examples.</p></blockquote> <p>The example below demonstrates how to predict the <code>&lt;mask&gt;</code> token with <a href="/docs/transformers/v5.27.0/en/main_classes/pipelines#transformers.Pipeline">Pipeline</a>, <a href="/docs/transformers/v5.27.0/en/model_doc/auto#transformers.AutoModel">AutoModel</a>, and from the command line.</p> <!> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Adapted from <a href="/docs/transformers/v5.27.0/en/model_doc/camembert#transformers.CamembertTokenizer">CamembertTokenizer</a> and <a href="/docs/transformers/v5.27.0/en/model_doc/mvp#transformers.RobertaTokenizer">BartTokenizer</a>. Construct a “fast” BARThez tokenizer. Based on <a href="https://github.com/google/sentencepiece" rel="nofollow">SentencePiece</a>.</p> <p>This tokenizer inherits from <a href="/docs/transformers/v5.27.0/en/main_classes/tokenizer#transformers.TokenizersBackend">PreTrainedTokenizerFast</a> which contains most of the main methods. Users should
refer to this superclass for more information regarding those methods.</p></div> <!> <p></p>`,1);function F(T,M){R(M,!1),W(()=>{new URLSearchParams(window.location.search).get("fw")}),B();var i=E();_("1hjw982",o=>{var s=C();I(s,"content",x),a(o,s)});var l=e(g(i),4);v(l,{containerStyle:"float: inline-end; margin-inline-start: 10px; display: inline-flex; position: relative; z-index: 10;"});var d=e(l,2);u(d,{title:"BARThez",local:"barthez",headingTag:"h1"});var c=e(d,10);U(c,{id:"usage",options:["Pipeline","AutoModel"],children:(o,s)=>{var h=X(),m=g(h);b(m,{id:"usage",option:"Pipeline",children:(n,z)=>{k(n,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMHBpcGVsaW5lJTBBJTBBJTBBcGlwZWxpbmUlMjAlM0QlMjBwaXBlbGluZSglMEElMjAlMjAlMjAlMjB0YXNrJTNEJTIyZmlsbC1tYXNrJTIyJTJDJTBBJTIwJTIwJTIwJTIwbW9kZWwlM0QlMjJtb3Vzc2FLYW0lMkZiYXJ0aGV6JTIyJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlJTNEMCUwQSklMEFwaXBlbGluZSglMjJMZXMlMjBwbGFudGVzJTIwcHJvZHVpc2VudCUyMCUzQ21hc2slM0UlMjBnciVDMyVBMmNlJTIwJUMzJUEwJTIwdW4lMjBwcm9jZXNzdXMlMjBhcHBlbCVDMyVBOSUyMHBob3Rvc3ludGglQzMlQThzZS4lMjIp",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> pipeline


pipeline = pipeline(
    task=<span class="hljs-string">&quot;fill-mask&quot;</span>,
    model=<span class="hljs-string">&quot;moussaKam/barthez&quot;</span>,
    device=<span class="hljs-number">0</span>
)
pipeline(<span class="hljs-string">&quot;Les plantes produisent &lt;mask&gt; grâce à un processus appelé photosynthèse.&quot;</span>)`,lang:"python",wrap:!1})},$$slots:{default:!0}});var y=e(m,2);b(y,{id:"usage",option:"AutoModel",children:(n,z)=>{k(n,{code:"aW1wb3J0JTIwdG9yY2glMEElMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwQXV0b01vZGVsRm9yTWFza2VkTE0lMkMlMjBBdXRvVG9rZW5pemVyJTBBJTBBJTBBdG9rZW5pemVyJTIwJTNEJTIwQXV0b1Rva2VuaXplci5mcm9tX3ByZXRyYWluZWQoJTBBJTIwJTIwJTIwJTIwJTIybW91c3NhS2FtJTJGYmFydGhleiUyMiUyQyUwQSklMEFtb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvck1hc2tlZExNLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjAlMjJtb3Vzc2FLYW0lMkZiYXJ0aGV6JTIyJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMkMlMEEpJTBBaW5wdXRzJTIwJTNEJTIwdG9rZW5pemVyKCUyMkxlcyUyMHBsYW50ZXMlMjBwcm9kdWlzZW50JTIwJTNDbWFzayUzRSUyMGdyJUMzJUEyY2UlMjAlQzMlQTAlMjB1biUyMHByb2Nlc3N1cyUyMGFwcGVsJUMzJUE5JTIwcGhvdG9zeW50aCVDMyVBOHNlLiUyMiUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpLnRvKG1vZGVsLmRldmljZSklMEElMEF3aXRoJTIwdG9yY2gubm9fZ3JhZCgpJTNBJTBBJTIwJTIwJTIwJTIwb3V0cHV0cyUyMCUzRCUyMG1vZGVsKCoqaW5wdXRzKSUwQSUyMCUyMCUyMCUyMHByZWRpY3Rpb25zJTIwJTNEJTIwb3V0cHV0cy5sb2dpdHMlMEElMEFtYXNrZWRfaW5kZXglMjAlM0QlMjB0b3JjaC53aGVyZShpbnB1dHMlNUInaW5wdXRfaWRzJyU1RCUyMCUzRCUzRCUyMHRva2VuaXplci5tYXNrX3Rva2VuX2lkKSU1QjElNUQlMEFwcmVkaWN0ZWRfdG9rZW5faWQlMjAlM0QlMjBwcmVkaWN0aW9ucyU1QjAlMkMlMjBtYXNrZWRfaW5kZXglNUQuYXJnbWF4KGRpbSUzRC0xKSUwQXByZWRpY3RlZF90b2tlbiUyMCUzRCUyMHRva2VuaXplci5kZWNvZGUocHJlZGljdGVkX3Rva2VuX2lkKSUwQSUwQXByaW50KGYlMjJUaGUlMjBwcmVkaWN0ZWQlMjB0b2tlbiUyMGlzJTNBJTIwJTdCcHJlZGljdGVkX3Rva2VuJTdEJTIyKQ==",highlighted:`<span class="hljs-keyword">import</span> torch

<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoModelForMaskedLM, AutoTokenizer


tokenizer = AutoTokenizer.from_pretrained(
    <span class="hljs-string">&quot;moussaKam/barthez&quot;</span>,
)
model = AutoModelForMaskedLM.from_pretrained(
    <span class="hljs-string">&quot;moussaKam/barthez&quot;</span>,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
)
inputs = tokenizer(<span class="hljs-string">&quot;Les plantes produisent &lt;mask&gt; grâce à un processus appelé photosynthèse.&quot;</span>, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(model.device)

<span class="hljs-keyword">with</span> torch.no_grad():
    outputs = model(**inputs)
    predictions = outputs.logits

masked_index = torch.where(inputs[<span class="hljs-string">&#x27;input_ids&#x27;</span>] == tokenizer.mask_token_id)[<span class="hljs-number">1</span>]
predicted_token_id = predictions[<span class="hljs-number">0</span>, masked_index].argmax(dim=-<span class="hljs-number">1</span>)
predicted_token = tokenizer.decode(predicted_token_id)

<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;The predicted token is: <span class="hljs-subst">{predicted_token}</span>&quot;</span>)`,lang:"python",wrap:!1})},$$slots:{default:!0}}),a(o,h)},$$slots:{default:!0}});var p=e(c,2);u(p,{title:"BarthezTokenizer",local:"transformers.BarthezTokenizer",headingTag:"h2"});var t=e(p,2),w=V(t);j(w,{name:"class transformers.BarthezTokenizer",anchor:"transformers.BarthezTokenizer",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/barthez/tokenization_barthez.py#L32",parameters:[{name:"vocab",val:": str | dict | list | None = None"},{name:"bos_token",val:" = '<s>'"},{name:"eos_token",val:" = '</s>'"},{name:"sep_token",val:" = '</s>'"},{name:"cls_token",val:" = '<s>'"},{name:"unk_token",val:" = '<unk>'"},{name:"pad_token",val:" = '<pad>'"},{name:"mask_token",val:" = '<mask>'"},{name:"add_prefix_space",val:" = True"},{name:"_spm_precompiled_charsmap",val:": str | None = None"},{name:"**kwargs",val:""}],parametersDescription:[{anchor:"transformers.BarthezTokenizer.bos_token",description:`<strong>bos_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;s&gt;&quot;</code>) &#x2014;
The beginning of sequence token that was used during pretraining. Can be used a sequence classifier token.
<div class="course-tip  bg-gradient-to-br dark:bg-gradient-to-r before:border-green-500 dark:before:border-green-800 from-green-50 dark:from-gray-900 to-white dark:to-gray-950 border border-green-50 text-green-700 dark:text-gray-400">
						
<p>When building a sequence using special tokens, this is not the token that is used for the beginning of
sequence. The token used is the <code>cls_token</code>.</p>

					</div>`,name:"bos_token"},{anchor:"transformers.BarthezTokenizer.eos_token",description:`<strong>eos_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;/s&gt;&quot;</code>) &#x2014;
The end of sequence token.
<div class="course-tip  bg-gradient-to-br dark:bg-gradient-to-r before:border-green-500 dark:before:border-green-800 from-green-50 dark:from-gray-900 to-white dark:to-gray-950 border border-green-50 text-green-700 dark:text-gray-400">
						
<p>When building a sequence using special tokens, this is not the token that is used for the end of sequence.
The token used is the <code>sep_token</code>.</p>

					</div>`,name:"eos_token"},{anchor:"transformers.BarthezTokenizer.sep_token",description:`<strong>sep_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;/s&gt;&quot;</code>) &#x2014;
The separator token, which is used when building a sequence from multiple sequences, e.g. two sequences for
sequence classification or for a text and a question for question answering. It is also used as the last
token of a sequence built with special tokens.`,name:"sep_token"},{anchor:"transformers.BarthezTokenizer.cls_token",description:`<strong>cls_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;s&gt;&quot;</code>) &#x2014;
The classifier token which is used when doing sequence classification (classification of the whole sequence
instead of per-token classification). It is the first token of the sequence when built with special tokens.`,name:"cls_token"},{anchor:"transformers.BarthezTokenizer.unk_token",description:`<strong>unk_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;unk&gt;&quot;</code>) &#x2014;
The unknown token. A token that is not in the vocabulary cannot be converted to an ID and is set to be this
token instead.`,name:"unk_token"},{anchor:"transformers.BarthezTokenizer.pad_token",description:`<strong>pad_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;pad&gt;&quot;</code>) &#x2014;
The token used for padding, for example when batching sequences of different lengths.`,name:"pad_token"},{anchor:"transformers.BarthezTokenizer.mask_token",description:`<strong>mask_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;mask&gt;&quot;</code>) &#x2014;
The token used for masking values. This is the token used when training this model with masked language
modeling. This is the token which the model will try to predict.`,name:"mask_token"},{anchor:"transformers.BarthezTokenizer.vocab_file",description:`<strong>vocab_file</strong> (<code>str</code>, <em>optional</em>) &#x2014;
<a href="https://github.com/google/sentencepiece" rel="nofollow">SentencePiece</a> file (generally has a <em>.spm</em> extension) that
contains the vocabulary necessary to instantiate a tokenizer.`,name:"vocab_file"},{anchor:"transformers.BarthezTokenizer.vocab",description:`<strong>vocab</strong> (<code>str</code>, <code>dict</code> or <code>list</code>, <em>optional</em>) &#x2014;
Custom vocabulary dictionary. If not provided, vocabulary is loaded from vocab_file.`,name:"vocab"},{anchor:"transformers.BarthezTokenizer.add_prefix_space",description:`<strong>add_prefix_space</strong> (<code>bool</code>, <em>optional</em>, defaults to <code>True</code>) &#x2014;
Whether or not to add an initial space to the input. This allows to treat the leading word just as any
other word.`,name:"add_prefix_space"}]}),f(4),G(t);var J=e(t,2);q(J,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/model_doc/barthez.md"}),f(2),a(T,i),Z()}export{F as component};
