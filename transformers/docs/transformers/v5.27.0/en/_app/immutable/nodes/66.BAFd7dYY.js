import"../chunks/DsnmJJEf.js";import{i as V,h as j,C as q,H as p,a as C,D as o,E as x,s as R,b as I}from"../chunks/C-zxg7TS.js";import{p as E,o as S,s as e,f as A,a as M,b as F,c as t,d as T,n,r as s}from"../chunks/DGxd7hEC.js";import{H as W}from"../chunks/Ctcak5gW.js";const G='{"title":"BARTpho","local":"bartpho","sections":[{"title":"Notes","local":"notes","sections":[],"depth":2},{"title":"BartphoTokenizer","local":"transformers.BartphoTokenizer","sections":[],"depth":2}],"depth":1}';var D=T('<meta name="hf:doc:metadata"/>'),H=T(`<p></p> <p><em>This model was published in HF papers on 2021-09-20 and contributed to Hugging Face Transformers on 2021-10-18.</em></p> <!> <!> <p><a href="https://huggingface.co/papers/2109.09701" rel="nofollow">BARTpho</a> is a large-scale Vietnamese sequence-to-sequence model. It offers a word-based and syllable-based version. This model is built on the <a href="./bart">BART</a> large architecture with its denoising pretraining.</p> <p>You can find all the original checkpoints under the <a href="https://huggingface.co/vinai/models?search=bartpho" rel="nofollow">VinAI</a> organization.</p> <blockquote class="tip"><p>This model was contributed by <a href="https://huggingface.co/dqnguyen" rel="nofollow">dqnguyen</a>.
Check out the right sidebar for examples of how to apply BARTpho to different language tasks.</p></blockquote> <p>The example below demonstrates how to summarize text with <a href="/docs/transformers/v5.27.0/en/main_classes/pipelines#transformers.Pipeline">Pipeline</a> or the <a href="/docs/transformers/v5.27.0/en/model_doc/auto#transformers.AutoModel">AutoModel</a> class.</p> <!> <!> <ul><li>BARTpho uses the large architecture of BART with an additional layer-normalization layer on top of the encoder and decoder. The BART-specific classes should be replaced with the mBART-specific classes.</li> <li>This implementation only handles tokenization through the <code>monolingual_vocab_file</code> file. This is a Vietnamese-specific subset of token types taken from that multilingual vocabulary. If you want to use this tokenizer for another language, replace the <code>monolingual_vocab_file</code> with one specialized for your target language.</li></ul> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Adapted from <a href="/docs/transformers/v5.27.0/en/model_doc/xlm-roberta#transformers.XLMRobertaTokenizer">XLMRobertaTokenizer</a>. Based on <a href="https://github.com/google/sentencepiece" rel="nofollow">SentencePiece</a>.</p> <p>This tokenizer inherits from <a href="/docs/transformers/v5.27.0/en/main_classes/tokenizer#transformers.PythonBackend">PreTrainedTokenizer</a> which contains most of the main methods. Users should refer to
this superclass for more information regarding those methods.</p> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Build model inputs from a sequence or a pair of sequence for sequence classification tasks by concatenating and
adding special tokens. An BARTPho sequence has the following format:</p> <ul><li>single sequence: <code>&lt;s&gt; X &lt;/s&gt;</code></li> <li>pair of sequences: <code>&lt;s&gt; A &lt;/s&gt;&lt;/s&gt; B &lt;/s&gt;</code></li></ul></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Create a mask from the two sequences passed to be used in a sequence-pair classification task. BARTPho does not
make use of token type ids, therefore a list of zeros is returned.</p></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Retrieve sequence ids from a token list that has no special tokens added. This method is called when adding
special tokens using the tokenizer <code>prepare_for_model</code> method.</p></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Override to use fairseq vocabulary</p></div></div> <!> <p></p>`,1);function L(y,J){E(J,!1),S(()=>{new URLSearchParams(window.location.search).get("fw")}),V();var h=H();j("1f29xvk",a=>{var c=D();R(c,"content",G),M(a,c)});var m=e(A(h),4);q(m,{containerStyle:"float: inline-end; margin-inline-start: 10px; display: inline-flex; position: relative; z-index: 10;"});var u=e(m,2);p(u,{title:"BARTpho",local:"bartpho",headingTag:"h1"});var g=e(u,10);C(g,{id:"usage",options:["AutoModel"],children:(a,c)=>{W(a,{id:"usage",option:"AutoModel",children:(z,Z)=>{I(z,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Ub2tlbml6ZXIlMkMlMjBCYXJ0Rm9yQ29uZGl0aW9uYWxHZW5lcmF0aW9uJTBBJTBBJTBBdG9rZW5pemVyJTIwJTNEJTIwQXV0b1Rva2VuaXplci5mcm9tX3ByZXRyYWluZWQoJTBBJTIwJTIwJTIwJTIwJTIydmluYWklMkZiYXJ0cGhvLXdvcmQlMjIlMkMlMEEpJTBBbW9kZWwlMjAlM0QlMjBCYXJ0Rm9yQ29uZGl0aW9uYWxHZW5lcmF0aW9uLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjAlMjJ2aW5haSUyRmJhcnRwaG8td29yZCUyMiUyQyUwQSUyMCUyMCUyMCUyMGRldmljZV9tYXAlM0QlMjJhdXRvJTIyJTJDJTBBKSUwQSUwQXRleHQlMjAlM0QlMjAlMjIlMjIlMjIlMEFRdWFuZyUyMHQlRTElQkIlOTVuZyUyMGglRTElQkIlQTNwJTIwaGF5JTIwZyVFMSVCQiU4RGklMjB0JUUxJUJBJUFGdCUyMGwlQzMlQTAlMjBxdWFuZyUyMGglRTElQkIlQTNwJTIwbCVDMyVBMCUyMHF1JUMzJUExJTIwdHIlQzMlQUNuaCUyMHRodSUyMG5oJUUxJUJBJUFEbiUyMHYlQzMlQTAlMjBjaHV5JUUxJUJCJTgzbiUyMGglQzMlQjNhJTIwbiVDNCU4M25nJTIwbCVDNiVCMCVFMSVCQiVBM25nJTIwJUMzJUExbmglMjBzJUMzJUExbmclMjBNJUUxJUJBJUI3dCUyMHRyJUUxJUJCJTlEaSUyMGMlRTElQkIlQTdhJTIwdGglRTElQkIlQjFjJTIwdiVFMSVCQSVBRHQlMkMlMEF0JUUxJUJBJUEzbyUyMHYlQzMlQTAlMjBtJUUxJUJCJTk5dCUyMHMlRTElQkIlOTElMjB2aSUyMGtodSVFMSVCQSVBOW4lMjAlQzQlOTElRTElQkIlODMlMjB0JUUxJUJBJUExbyUyMHJhJTIwaCVFMSVCQiVBM3AlMjBjaCVFMSVCQSVBNXQlMjBoJUUxJUJCJUFGdSUyMGMlQzYlQTElMjBwaCVFMSVCQiVBNWMlMjB2JUUxJUJCJUE1JTIwYiVFMSVCQSVBM24lMjB0aCVDMyVBMm4lMjBjJUM1JUE5bmclMjBuaCVDNiVCMCUyMGwlQzMlQTBtJTIwbmd1JUUxJUJCJTkzbiUyMHRoJUUxJUJCJUE5YyUyMCVDNCU4M24lMjBjaG8lMjBoJUUxJUJBJUE3dSUyMGglRTElQkElQkZ0JTIwYyVDMyVBMWMlMjBzaW5oJTIwdiVFMSVCQSVBRHQlMEF0ciVDMyVBQW4lMjBUciVDMyVBMWklMjAlQzQlOTAlRTElQkElQTV0LiUyMFF1YW5nJTIwaCVFMSVCQiVBM3AlMjB0cm9uZyUyMHRoJUUxJUJCJUIxYyUyMHYlRTElQkElQUR0JTIwdGglQzYlQjAlRTElQkIlOURuZyUyMGxpJUMzJUFBbiUyMHF1YW4lMjAlQzQlOTElRTElQkElQkZuJTIwY2glRTElQkElQTV0JTIwdCVFMSVCQiU5MSUyMGRpJUUxJUJCJTg3cCUyMGwlRTElQkIlQTVjJTIwbSVDMyVBMHUlMjB4YW5oJTIwbCVDMyVBMSUyMGMlQzMlQTJ5JTIwdiVDMyVBMCUyMHQlRTElQkElQTFvJTIwcmElMjBveHklMjBuaCVDNiVCMCUyMG0lRTElQkIlOTl0JTIwcyVFMSVCQSVBM24lMjBwaCVFMSVCQSVBOW0lMjBwaCVFMSVCQiVBNSUwQSUyMiUyMiUyMiUwQWlucHV0cyUyMCUzRCUyMHRva2VuaXplcih0ZXh0JTJDJTIwcmV0dXJuX3RlbnNvcnMlM0QlMjJwdCUyMikudG8obW9kZWwuZGV2aWNlKSUwQSUwQW91dHB1dHMlMjAlM0QlMjBtb2RlbC5nZW5lcmF0ZShpbnB1dHMlNUIlMjJpbnB1dF9pZHMlMjIlNUQlMkMlMjBudW1fYmVhbXMlM0QyJTJDJTIwbWluX2xlbmd0aCUzRDAlMkMlMjBtYXhfbGVuZ3RoJTNEMjApJTBBdG9rZW5pemVyLmJhdGNoX2RlY29kZShvdXRwdXRzJTJDJTIwc2tpcF9zcGVjaWFsX3Rva2VucyUzRFRydWUlMkMlMjBjbGVhbl91cF90b2tlbml6YXRpb25fc3BhY2VzJTNERmFsc2UpJTVCMCU1RA==",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoTokenizer, BartForConditionalGeneration


tokenizer = AutoTokenizer.from_pretrained(
    <span class="hljs-string">&quot;vinai/bartpho-word&quot;</span>,
)
model = BartForConditionalGeneration.from_pretrained(
    <span class="hljs-string">&quot;vinai/bartpho-word&quot;</span>,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
)

text = <span class="hljs-string">&quot;&quot;&quot;
Quang tổng hợp hay gọi tắt là quang hợp là quá trình thu nhận và chuyển hóa năng lượng ánh sáng Mặt trời của thực vật,
tảo và một số vi khuẩn để tạo ra hợp chất hữu cơ phục vụ bản thân cũng như làm nguồn thức ăn cho hầu hết các sinh vật
trên Trái Đất. Quang hợp trong thực vật thường liên quan đến chất tố diệp lục màu xanh lá cây và tạo ra oxy như một sản phẩm phụ
&quot;&quot;&quot;</span>
inputs = tokenizer(text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(model.device)

outputs = model.generate(inputs[<span class="hljs-string">&quot;input_ids&quot;</span>], num_beams=<span class="hljs-number">2</span>, min_length=<span class="hljs-number">0</span>, max_length=<span class="hljs-number">20</span>)
tokenizer.batch_decode(outputs, skip_special_tokens=<span class="hljs-literal">True</span>, clean_up_tokenization_spaces=<span class="hljs-literal">False</span>)[<span class="hljs-number">0</span>]`,lang:"python",wrap:!1})},$$slots:{default:!0}})},$$slots:{default:!0}});var k=e(g,2);p(k,{title:"Notes",local:"notes",headingTag:"h2"});var f=e(k,4);p(f,{title:"BartphoTokenizer",local:"transformers.BartphoTokenizer",headingTag:"h2"});var r=e(f,2),_=t(r);o(_,{name:"class transformers.BartphoTokenizer",anchor:"transformers.BartphoTokenizer",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/bartpho/tokenization_bartpho.py#L32",parameters:[{name:"vocab_file",val:""},{name:"monolingual_vocab_file",val:""},{name:"bos_token",val:" = '<s>'"},{name:"eos_token",val:" = '</s>'"},{name:"sep_token",val:" = '</s>'"},{name:"cls_token",val:" = '<s>'"},{name:"unk_token",val:" = '<unk>'"},{name:"pad_token",val:" = '<pad>'"},{name:"mask_token",val:" = '<mask>'"},{name:"sp_model_kwargs",val:": dict[str, typing.Any] | None = None"},{name:"**kwargs",val:""}],parametersDescription:[{anchor:"transformers.BartphoTokenizer.vocab_file",description:`<strong>vocab_file</strong> (<code>str</code>) &#x2014;
Path to the vocabulary file. This vocabulary is the pre-trained SentencePiece model available from the
multilingual XLM-RoBERTa, also used in mBART, consisting of 250K types.`,name:"vocab_file"},{anchor:"transformers.BartphoTokenizer.monolingual_vocab_file",description:`<strong>monolingual_vocab_file</strong> (<code>str</code>) &#x2014;
Path to the monolingual vocabulary file. This monolingual vocabulary consists of Vietnamese-specialized
types extracted from the multilingual vocabulary vocab_file of 250K types.`,name:"monolingual_vocab_file"},{anchor:"transformers.BartphoTokenizer.bos_token",description:`<strong>bos_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;s&gt;&quot;</code>) &#x2014;
The beginning of sequence token that was used during pretraining. Can be used a sequence classifier token.
<div class="course-tip  bg-gradient-to-br dark:bg-gradient-to-r before:border-green-500 dark:before:border-green-800 from-green-50 dark:from-gray-900 to-white dark:to-gray-950 border border-green-50 text-green-700 dark:text-gray-400">
						
<p>When building a sequence using special tokens, this is not the token that is used for the beginning of
sequence. The token used is the <code>cls_token</code>.</p>

					</div>`,name:"bos_token"},{anchor:"transformers.BartphoTokenizer.eos_token",description:`<strong>eos_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;/s&gt;&quot;</code>) &#x2014;
The end of sequence token.
<div class="course-tip  bg-gradient-to-br dark:bg-gradient-to-r before:border-green-500 dark:before:border-green-800 from-green-50 dark:from-gray-900 to-white dark:to-gray-950 border border-green-50 text-green-700 dark:text-gray-400">
						
<p>When building a sequence using special tokens, this is not the token that is used for the end of sequence.
The token used is the <code>sep_token</code>.</p>

					</div>`,name:"eos_token"},{anchor:"transformers.BartphoTokenizer.sep_token",description:`<strong>sep_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;/s&gt;&quot;</code>) &#x2014;
The separator token, which is used when building a sequence from multiple sequences, e.g. two sequences for
sequence classification or for a text and a question for question answering. It is also used as the last
token of a sequence built with special tokens.`,name:"sep_token"},{anchor:"transformers.BartphoTokenizer.cls_token",description:`<strong>cls_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;s&gt;&quot;</code>) &#x2014;
The classifier token which is used when doing sequence classification (classification of the whole sequence
instead of per-token classification). It is the first token of the sequence when built with special tokens.`,name:"cls_token"},{anchor:"transformers.BartphoTokenizer.unk_token",description:`<strong>unk_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;unk&gt;&quot;</code>) &#x2014;
The unknown token. A token that is not in the vocabulary cannot be converted to an ID and is set to be this
token instead.`,name:"unk_token"},{anchor:"transformers.BartphoTokenizer.pad_token",description:`<strong>pad_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;pad&gt;&quot;</code>) &#x2014;
The token used for padding, for example when batching sequences of different lengths.`,name:"pad_token"},{anchor:"transformers.BartphoTokenizer.mask_token",description:`<strong>mask_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;mask&gt;&quot;</code>) &#x2014;
The token used for masking values. This is the token used when training this model with masked language
modeling. This is the token which the model will try to predict.`,name:"mask_token"},{anchor:"transformers.BartphoTokenizer.sp_model_kwargs",description:`<strong>sp_model_kwargs</strong> (<code>dict</code>, <em>optional</em>) &#x2014;
Will be passed to the <code>SentencePieceProcessor.__init__()</code> method. The <a href="https://github.com/google/sentencepiece/tree/master/python" rel="nofollow">Python wrapper for
SentencePiece</a> can be used, among other things,
to set:
<ul>
<li>
<p><code>enable_sampling</code>: Enable subword regularization.</p>
</li>
<li>
<p><code>nbest_size</code>: Sampling parameters for unigram. Invalid for BPE-Dropout.</p>
<ul>
<li><code>nbest_size = {0,1}</code>: No sampling is performed.</li>
<li><code>nbest_size &gt; 1</code>: samples from the nbest_size results.</li>
<li><code>nbest_size &lt; 0</code>: assuming that nbest_size is infinite and samples from the all hypothesis (lattice)
using forward-filtering-and-backward-sampling algorithm.</li>
</ul>
</li>
<li>
<p><code>alpha</code>: Smoothing parameter for unigram sampling, and dropout probability of merge operations for
BPE-dropout.</p>
</li>
</ul>`,name:"sp_model_kwargs"},{anchor:"transformers.BartphoTokenizer.sp_model",description:`<strong>sp_model</strong> (<code>SentencePieceProcessor</code>) &#x2014;
The <em>SentencePiece</em> processor that is used for every conversion (string, tokens and IDs).`,name:"sp_model"}]});var i=e(_,6),U=t(i);o(U,{name:"build_inputs_with_special_tokens",anchor:"transformers.BartphoTokenizer.build_inputs_with_special_tokens",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/bartpho/tokenization_bartpho.py#L160",parameters:[{name:"token_ids_0",val:": list[int]"},{name:"token_ids_1",val:": list[int] | None = None"}],parametersDescription:[{anchor:"transformers.BartphoTokenizer.build_inputs_with_special_tokens.token_ids_0",description:`<strong>token_ids_0</strong> (<code>list[int]</code>) &#x2014;
List of IDs to which the special tokens will be added.`,name:"token_ids_0"},{anchor:"transformers.BartphoTokenizer.build_inputs_with_special_tokens.token_ids_1",description:`<strong>token_ids_1</strong> (<code>list[int]</code>, <em>optional</em>) &#x2014;
Optional second list of IDs for sequence pairs.`,name:"token_ids_1"}],returnDescription:`
<p>List of <a href="../glossary#input-ids">input IDs</a> with the appropriate special tokens.</p>
`,returnType:`
<p><code>list[int]</code></p>
`}),n(4),s(i);var l=e(i,2),B=t(l);o(B,{name:"create_token_type_ids_from_sequences",anchor:"transformers.BartphoTokenizer.create_token_type_ids_from_sequences",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/bartpho/tokenization_bartpho.py#L214",parameters:[{name:"token_ids_0",val:": list[int]"},{name:"token_ids_1",val:": list[int] | None = None"}],parametersDescription:[{anchor:"transformers.BartphoTokenizer.create_token_type_ids_from_sequences.token_ids_0",description:`<strong>token_ids_0</strong> (<code>list[int]</code>) &#x2014;
List of IDs.`,name:"token_ids_0"},{anchor:"transformers.BartphoTokenizer.create_token_type_ids_from_sequences.token_ids_1",description:`<strong>token_ids_1</strong> (<code>list[int]</code>, <em>optional</em>) &#x2014;
Optional second list of IDs for sequence pairs.`,name:"token_ids_1"}],returnDescription:`
<p>List of zeros.</p>
`,returnType:`
<p><code>list[int]</code></p>
`}),n(2),s(l);var d=e(l,2),v=t(d);o(v,{name:"get_special_tokens_mask",anchor:"transformers.BartphoTokenizer.get_special_tokens_mask",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/bartpho/tokenization_bartpho.py#L186",parameters:[{name:"token_ids_0",val:": list[int]"},{name:"token_ids_1",val:": list[int] | None = None"},{name:"already_has_special_tokens",val:": bool = False"}],parametersDescription:[{anchor:"transformers.BartphoTokenizer.get_special_tokens_mask.token_ids_0",description:`<strong>token_ids_0</strong> (<code>list[int]</code>) &#x2014;
List of IDs.`,name:"token_ids_0"},{anchor:"transformers.BartphoTokenizer.get_special_tokens_mask.token_ids_1",description:`<strong>token_ids_1</strong> (<code>list[int]</code>, <em>optional</em>) &#x2014;
Optional second list of IDs for sequence pairs.`,name:"token_ids_1"},{anchor:"transformers.BartphoTokenizer.get_special_tokens_mask.already_has_special_tokens",description:`<strong>already_has_special_tokens</strong> (<code>bool</code>, <em>optional</em>, defaults to <code>False</code>) &#x2014;
Whether or not the token list is already formatted with special tokens for the model.`,name:"already_has_special_tokens"}],returnDescription:`
<p>A list of integers in the range [0, 1]: 1 for a special token, 0 for a sequence token.</p>
`,returnType:`
<p><code>list[int]</code></p>
`}),n(2),s(d);var b=e(d,2),w=t(b);o(w,{name:"get_vocab",anchor:"transformers.BartphoTokenizer.get_vocab",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/bartpho/tokenization_bartpho.py#L244",parameters:[]}),n(2),s(b),s(r);var Q=e(r,2);x(Q,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/model_doc/bartpho.md"}),n(2),M(y,h),F()}export{L as component};
