import"../chunks/DsnmJJEf.js";import{i as X,h as E,C as Y,H as t,a as H,b as a,D as r,E as S,s as P}from"../chunks/C-zxg7TS.js";import{p as A,o as L,s as e,f as u,a as l,b as D,c as i,d,r as c,n as R}from"../chunks/DGxd7hEC.js";import{T as K}from"../chunks/DY7TaSHf.js";import{E as O}from"../chunks/4UE8NGiU.js";import{H as $}from"../chunks/Ctcak5gW.js";const ee='{"title":"ColQwen2","local":"colqwen2","sections":[{"title":"Notes","local":"notes","sections":[],"depth":2},{"title":"ColQwen2Config","local":"transformers.ColQwen2Config","sections":[],"depth":2},{"title":"ColQwen2Processor","local":"transformers.ColQwen2Processor","sections":[],"depth":2},{"title":"ColQwen2ForRetrieval","local":"transformers.ColQwen2ForRetrieval","sections":[],"depth":2}],"depth":1}';var oe=d('<meta name="hf:doc:metadata"/>'),ne=d("<!> <p>If you have issue with loading the images with PIL, you can use the following code to create dummy images:</p> <!>",1),se=d("<p>Example:</p> <!>",1),te=d(`<p>Although the recipe for forward pass needs to be defined within this function, one should call the <code>Module</code> instance afterwards instead of this since the former takes care of running the pre and post processing steps while
the latter silently ignores them.</p>`),ae=d(`<p></p> <p><em>This model was published in HF papers on 2024-06-27 and contributed to Hugging Face Transformers on 2025-06-02.</em></p> <!> <!> <p><a href="https://huggingface.co/papers/2407.01449" rel="nofollow">ColQwen2</a> is a variant of the <a href="./colpali">ColPali</a> model designed to retrieve documents by analyzing their visual features. Unlike traditional systems that rely heavily on text extraction and OCR, ColQwen2 treats each page as an image. It uses the <a href="./qwen2_vl">Qwen2-VL</a> backbone to capture not only text, but also the layout, tables, charts, and other visual elements to create detailed multi-vector embeddings that can be used for retrieval by computing pairwise late interaction similarity scores. This offers a more comprehensive understanding of documents and enables more efficient and accurate retrieval.</p> <p>This model was contributed by <a href="https://huggingface.co/tonywu71" rel="nofollow">@tonywu71</a> (ILLUIN Technology) and <a href="https://huggingface.co/yonigozlan" rel="nofollow">@yonigozlan</a> (HuggingFace).</p> <p>You can find all the original ColPali checkpoints under Vidore’s <a href="https://huggingface.co/collections/vidore/hf-native-colvision-models-6755d68fc60a8553acaa96f7" rel="nofollow">Hf-native ColVision Models</a> collection.</p> <blockquote class="tip"><p>Click on the ColQwen2 models in the right sidebar for more examples of how to use ColQwen2 for image retrieval.</p></blockquote> <!> <p>Quantization reduces the memory burden of large models by representing the weights in a lower precision. Refer to the <a href="../quantization/overview">Quantization</a> overview for more available quantization backends.</p> <p>The example below uses <a href="../quantization/bitsandbytes">bitsandbytes</a> to quantize the weights to int4.</p> <!> <p>You can also use checkpoints for <code>ColQwen2.5</code> that are <strong>compatible with the ColQwen2 architecture</strong>. This version of the model uses <a href="./qwen2_5_vl">Qwen2_5_VL</a> as the backbone.</p> <!> <!> <ul><li><code>score_retrieval()</code> returns a 2D tensor where the first dimension is the number of queries and the second dimension is the number of images. A higher score indicates more similarity between the query and image.</li> <li>Unlike ColPali, ColQwen2 supports arbitrary image resolutions and aspect ratios, which means images are not resized into fixed-size squares. This preserves more of the original input signal.</li> <li>Larger input images generate longer multi-vector embeddings, allowing users to adjust image resolution to balance performance and memory usage.</li></ul> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>This is the configuration class to store the configuration of a Colqwen2Model. It is used to instantiate a Colqwen2
model according to the specified arguments, defining the model architecture. Instantiating a configuration with the
defaults will yield a similar configuration to that of the <a href="https://huggingface.co/vidore/colqwen2-v1.0-hf" rel="nofollow">vidore/colqwen2-v1.0-hf</a></p> <p>Configuration objects inherit from <a href="/docs/transformers/v5.27.0/en/main_classes/configuration#transformers.PreTrainedConfig">PreTrainedConfig</a> and can be used to control the model outputs. Read the
documentation from <a href="/docs/transformers/v5.27.0/en/main_classes/configuration#transformers.PreTrainedConfig">PreTrainedConfig</a> for more information.</p> <!></div> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Constructs a ColQwen2Processor which wraps a image processor and a tokenizer into a single processor.</p> <p><a href="/docs/transformers/v5.27.0/en/model_doc/colqwen2#transformers.ColQwen2Processor">ColQwen2Processor</a> offers all the functionalities of <a href="/docs/transformers/v5.27.0/en/model_doc/qwen2_vl#transformers.Qwen2VLImageProcessor">Qwen2VLImageProcessor</a> and <a href="/docs/transformers/v5.27.0/en/model_doc/qwen2#transformers.Qwen2Tokenizer">Qwen2Tokenizer</a>. See the <a href="/docs/transformers/v5.27.0/en/model_doc/qwen2_vl#transformers.Qwen2VLImageProcessor">~Qwen2VLImageProcessor</a> and <a href="/docs/transformers/v5.27.0/en/model_doc/qwen2#transformers.Qwen2Tokenizer">~Qwen2Tokenizer</a> for more information.</p> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!></div></div> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Following the ColPali approach, ColQwen2 leverages VLMs to construct efficient multi-vector embeddings directly
from document images (“screenshots”) for document retrieval. The model is trained to maximize the similarity
between these document embeddings and the corresponding query embeddings, using the late interaction method
introduced in ColBERT.</p> <p>Using ColQwen2 removes the need for potentially complex and brittle layout recognition and OCR pipelines with
a single model that can take into account both the textual and visual content (layout, charts, …) of a document.</p> <p>ColQwen2 is part of the ColVision model family, which was introduced with ColPali in the following paper: <a href="https://huggingface.co/papers/2407.01449" rel="nofollow"><em>ColPali: Efficient Document Retrieval with Vision Language Models</em></a>.</p> <p>This model inherits from <a href="/docs/transformers/v5.27.0/en/main_classes/model#transformers.PreTrainedModel">PreTrainedModel</a>. Check the superclass documentation for the generic methods the
library implements for all its model (such as downloading or saving, resizing the input embeddings, pruning heads
etc.)</p> <p>This model is also a PyTorch <a href="https://pytorch.org/docs/stable/nn.html#torch.nn.Module" rel="nofollow">torch.nn.Module</a> subclass.
Use it as a regular PyTorch Module and refer to the PyTorch documentation for all matter related to general usage
and behavior.</p> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>The <a href="/docs/transformers/v5.27.0/en/model_doc/colqwen2#transformers.ColQwen2ForRetrieval">ColQwen2ForRetrieval</a> forward method, overrides the <code>__call__</code> special method.</p> <!> <ul><li><p><strong>loss</strong> (<code>torch.Tensor</code> of shape <code>(1,)</code>, <em>optional</em>, returned when <code>labels</code> is provided) — Language modeling loss (for next-token prediction).</p></li> <li><p><strong>embeddings</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length, hidden_size)</code>) — The embeddings of the model.</p></li> <li><p><strong>cache</strong> (<code>Cache</code>, <em>optional</em>, returned when <code>use_cache=True</code> is passed or when <code>config.use_cache=True</code>) — It is a <a href="/docs/transformers/v5.27.0/en/internal/generation_utils#transformers.Cache">Cache</a> instance. For more details, see our <a href="https://huggingface.co/docs/transformers/en/kv_cache" rel="nofollow">kv cache guide</a>.
Contains pre-computed hidden-states (key and values in the self-attention blocks) that can be used (see <code>past_key_values</code> input) to speed up sequential decoding.</p></li> <li><p><strong>hidden_states</strong> (<code>tuple[torch.Tensor]</code>, <em>optional</em>, returned when <code>output_hidden_states=True</code> is passed or when <code>config.output_hidden_states=True</code>) — Tuple of <code>torch.Tensor</code> (one for the output of the embeddings, if the model has an embedding layer, +
one for the output of each layer) of shape <code>(batch_size, sequence_length, hidden_size)</code>.</p> <p>Hidden-states of the model at the output of each layer plus the optional initial embedding outputs.</p></li> <li><p><strong>attentions</strong> (<code>tuple[torch.Tensor]</code>, <em>optional</em>, returned when <code>output_attentions=True</code> is passed or when <code>config.output_attentions=True</code>) — Tuple of <code>torch.Tensor</code> (one for each layer) of shape <code>(batch_size, num_heads, sequence_length, sequence_length)</code>.</p> <p>Attentions weights after the attention softmax, used to compute the weighted average in the self-attention
heads.</p></li> <li><p><strong>image_outputs</strong> (<code>BaseModelOutputWithPooling</code>, <em>optional</em>) — Output of the image encoder: <code>last_hidden_state</code>, <code>pooler_output</code>, <code>hidden_states</code> and <code>attentions</code>. <code>None</code> if no images were processed.</p></li></ul></div></div> <!> <p></p>`,1);function pe(F,z){A(z,!1),L(()=>{new URLSearchParams(window.location.search).get("fw")}),X();var g=ae();E("1d50b6l",o=>{var s=oe();P(s,"content",ee),l(o,s)});var f=e(u(g),4);Y(f,{containerStyle:"float: inline-end; margin-inline-start: 10px; display: inline-flex; position: relative; z-index: 10;"});var y=e(f,2);t(y,{title:"ColQwen2",local:"colqwen2",headingTag:"h1"});var w=e(y,10);H(w,{id:"usage",options:["image retrieval"],children:(o,s)=>{$(o,{id:"usage",option:"image retrieval",children:(n,k)=>{var B=ne(),Q=u(B);a(Q,{code:"aW1wb3J0JTIwcmVxdWVzdHMlMEFpbXBvcnQlMjB0b3JjaCUwQWZyb20lMjBQSUwlMjBpbXBvcnQlMjBJbWFnZSUwQSUwQWZyb20lMjB0cmFuc2Zvcm1lcnMlMjBpbXBvcnQlMjBDb2xRd2VuMkZvclJldHJpZXZhbCUyQyUyMENvbFF3ZW4yUHJvY2Vzc29yJTBBZnJvbSUyMHRyYW5zZm9ybWVycy51dGlscy5pbXBvcnRfdXRpbHMlMjBpbXBvcnQlMjBpc19mbGFzaF9hdHRuXzJfYXZhaWxhYmxlJTBBJTBBJTBBJTIzJTIwTG9hZCUyMHRoZSUyMG1vZGVsJTIwYW5kJTIwdGhlJTIwcHJvY2Vzc29yJTBBbW9kZWxfbmFtZSUyMCUzRCUyMCUyMnZpZG9yZSUyRmNvbHF3ZW4yLXYxLjAtaGYlMjIlMEElMEFtb2RlbCUyMCUzRCUyMENvbFF3ZW4yRm9yUmV0cmlldmFsLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjBtb2RlbF9uYW1lJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMkMlMjAlMjAlMjMlMjAlMjJjcHUlMjIlMkMlMjAlMjJjdWRhJTIyJTJDJTIwJTIyeHB1JTIyJTIwb3IlMjAlMjJtcHMlMjIlMjBmb3IlMjBBcHBsZSUyMFNpbGljb24lMEElMjAlMjAlMjAlMjBhdHRuX2ltcGxlbWVudGF0aW9uJTNEJTIyZmxhc2hfYXR0ZW50aW9uXzIlMjIlMjBpZiUyMGlzX2ZsYXNoX2F0dG5fMl9hdmFpbGFibGUoKSUyMGVsc2UlMjAlMjJzZHBhJTIyJTJDJTBBKSUwQXByb2Nlc3NvciUyMCUzRCUyMENvbFF3ZW4yUHJvY2Vzc29yLmZyb21fcHJldHJhaW5lZChtb2RlbF9uYW1lKSUwQSUwQSUyMyUyMFRoZSUyMGRvY3VtZW50JTIwcGFnZSUyMHNjcmVlbnNob3RzJTIwZnJvbSUyMHlvdXIlMjBjb3JwdXMlMEF1cmwxJTIwJTNEJTIwJTIyaHR0cHMlM0ElMkYlMkZ1cGxvYWQud2lraW1lZGlhLm9yZyUyRndpa2lwZWRpYSUyRmNvbW1vbnMlMkY4JTJGODklMkZVUy1vcmlnaW5hbC1EZWNsYXJhdGlvbi0xNzc2LmpwZyUyMiUwQXVybDIlMjAlM0QlMjAlMjJodHRwcyUzQSUyRiUyRnVwbG9hZC53aWtpbWVkaWEub3JnJTJGd2lraXBlZGlhJTJGY29tbW9ucyUyRnRodW1iJTJGNCUyRjRjJTJGUm9tZW9hbmRqdWxpZXQxNTk3LmpwZyUyRjUwMHB4LVJvbWVvYW5kanVsaWV0MTU5Ny5qcGclMjIlMEElMEFpbWFnZXMlMjAlM0QlMjAlNUIlMEElMjAlMjAlMjAlMjBJbWFnZS5vcGVuKHJlcXVlc3RzLmdldCh1cmwxJTJDJTIwc3RyZWFtJTNEVHJ1ZSkucmF3KSUyQyUwQSUyMCUyMCUyMCUyMEltYWdlLm9wZW4ocmVxdWVzdHMuZ2V0KHVybDIlMkMlMjBzdHJlYW0lM0RUcnVlKS5yYXcpJTJDJTBBJTVEJTBBJTBBJTIzJTIwVGhlJTIwcXVlcmllcyUyMHlvdSUyMHdhbnQlMjB0byUyMHJldHJpZXZlJTIwZG9jdW1lbnRzJTIwZm9yJTBBcXVlcmllcyUyMCUzRCUyMCU1QiUwQSUyMCUyMCUyMCUyMCUyMldoZW4lMjB3YXMlMjB0aGUlMjBVbml0ZWQlMjBTdGF0ZXMlMjBEZWNsYXJhdGlvbiUyMG9mJTIwSW5kZXBlbmRlbmNlJTIwcHJvY2xhaW1lZCUzRiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMldobyUyMHByaW50ZWQlMjB0aGUlMjBlZGl0aW9uJTIwb2YlMjBSb21lbyUyMGFuZCUyMEp1bGlldCUzRiUyMiUyQyUwQSU1RCUwQSUwQSUyMyUyMFByb2Nlc3MlMjB0aGUlMjBpbnB1dHMlMEFpbnB1dHNfaW1hZ2VzJTIwJTNEJTIwcHJvY2Vzc29yKGltYWdlcyUzRGltYWdlcykudG8obW9kZWwuZGV2aWNlKSUwQWlucHV0c190ZXh0JTIwJTNEJTIwcHJvY2Vzc29yKHRleHQlM0RxdWVyaWVzKS50byhtb2RlbC5kZXZpY2UpJTBBJTBBJTIzJTIwRm9yd2FyZCUyMHBhc3MlMEF3aXRoJTIwdG9yY2gubm9fZ3JhZCgpJTNBJTBBJTIwJTIwJTIwJTIwaW1hZ2VfZW1iZWRkaW5ncyUyMCUzRCUyMG1vZGVsKCoqaW5wdXRzX2ltYWdlcykuZW1iZWRkaW5ncyUwQSUyMCUyMCUyMCUyMHF1ZXJ5X2VtYmVkZGluZ3MlMjAlM0QlMjBtb2RlbCgqKmlucHV0c190ZXh0KS5lbWJlZGRpbmdzJTBBJTBBJTIzJTIwU2NvcmUlMjB0aGUlMjBxdWVyaWVzJTIwYWdhaW5zdCUyMHRoZSUyMGltYWdlcyUwQXNjb3JlcyUyMCUzRCUyMHByb2Nlc3Nvci5zY29yZV9yZXRyaWV2YWwocXVlcnlfZW1iZWRkaW5ncyUyQyUyMGltYWdlX2VtYmVkZGluZ3MpJTBBJTBBcHJpbnQoJTIyUmV0cmlldmFsJTIwc2NvcmVzJTIwKHF1ZXJ5JTIweCUyMGltYWdlKSUzQSUyMiklMEFwcmludChzY29yZXMp",highlighted:`<span class="hljs-keyword">import</span> requests
<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> PIL <span class="hljs-keyword">import</span> Image

<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> ColQwen2ForRetrieval, ColQwen2Processor
<span class="hljs-keyword">from</span> transformers.utils.import_utils <span class="hljs-keyword">import</span> is_flash_attn_2_available


<span class="hljs-comment"># Load the model and the processor</span>
model_name = <span class="hljs-string">&quot;vidore/colqwen2-v1.0-hf&quot;</span>

model = ColQwen2ForRetrieval.from_pretrained(
    model_name,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,  <span class="hljs-comment"># &quot;cpu&quot;, &quot;cuda&quot;, &quot;xpu&quot; or &quot;mps&quot; for Apple Silicon</span>
    attn_implementation=<span class="hljs-string">&quot;flash_attention_2&quot;</span> <span class="hljs-keyword">if</span> is_flash_attn_2_available() <span class="hljs-keyword">else</span> <span class="hljs-string">&quot;sdpa&quot;</span>,
)
processor = ColQwen2Processor.from_pretrained(model_name)

<span class="hljs-comment"># The document page screenshots from your corpus</span>
url1 = <span class="hljs-string">&quot;https://upload.wikimedia.org/wikipedia/commons/8/89/US-original-Declaration-1776.jpg&quot;</span>
url2 = <span class="hljs-string">&quot;https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Romeoandjuliet1597.jpg/500px-Romeoandjuliet1597.jpg&quot;</span>

images = [
    Image.<span class="hljs-built_in">open</span>(requests.get(url1, stream=<span class="hljs-literal">True</span>).raw),
    Image.<span class="hljs-built_in">open</span>(requests.get(url2, stream=<span class="hljs-literal">True</span>).raw),
]

<span class="hljs-comment"># The queries you want to retrieve documents for</span>
queries = [
    <span class="hljs-string">&quot;When was the United States Declaration of Independence proclaimed?&quot;</span>,
    <span class="hljs-string">&quot;Who printed the edition of Romeo and Juliet?&quot;</span>,
]

<span class="hljs-comment"># Process the inputs</span>
inputs_images = processor(images=images).to(model.device)
inputs_text = processor(text=queries).to(model.device)

<span class="hljs-comment"># Forward pass</span>
<span class="hljs-keyword">with</span> torch.no_grad():
    image_embeddings = model(**inputs_images).embeddings
    query_embeddings = model(**inputs_text).embeddings

<span class="hljs-comment"># Score the queries against the images</span>
scores = processor.score_retrieval(query_embeddings, image_embeddings)

<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Retrieval scores (query x image):&quot;</span>)
<span class="hljs-built_in">print</span>(scores)`,lang:"python",wrap:!1});var V=e(Q,4);a(V,{code:"aW1hZ2VzJTIwJTNEJTIwJTVCJTBBJTIwJTIwJTIwJTIwSW1hZ2UubmV3KCUyMlJHQiUyMiUyQyUyMCgxMjglMkMlMjAxMjgpJTJDJTIwY29sb3IlM0QlMjJ3aGl0ZSUyMiklMkMlMEElMjAlMjAlMjAlMjBJbWFnZS5uZXcoJTIyUkdCJTIyJTJDJTIwKDY0JTJDJTIwMzIpJTJDJTIwY29sb3IlM0QlMjJibGFjayUyMiklMkMlMEElNUQ=",highlighted:`images = [
    Image.new(<span class="hljs-string">&quot;RGB&quot;</span>, (<span class="hljs-number">128</span>, <span class="hljs-number">128</span>), color=<span class="hljs-string">&quot;white&quot;</span>),
    Image.new(<span class="hljs-string">&quot;RGB&quot;</span>, (<span class="hljs-number">64</span>, <span class="hljs-number">32</span>), color=<span class="hljs-string">&quot;black&quot;</span>),
]`,lang:"python",wrap:!1}),l(n,B)},$$slots:{default:!0}})},$$slots:{default:!0}});var M=e(w,6);a(M,{code:"aW1wb3J0JTIwcmVxdWVzdHMlMEFpbXBvcnQlMjB0b3JjaCUwQWZyb20lMjBQSUwlMjBpbXBvcnQlMjBJbWFnZSUwQSUwQWZyb20lMjB0cmFuc2Zvcm1lcnMlMjBpbXBvcnQlMjBCaXRzQW5kQnl0ZXNDb25maWclMkMlMjBDb2xRd2VuMkZvclJldHJpZXZhbCUyQyUyMENvbFF3ZW4yUHJvY2Vzc29yJTBBJTBBJTBBbW9kZWxfbmFtZSUyMCUzRCUyMCUyMnZpZG9yZSUyRmNvbHF3ZW4yLXYxLjAtaGYlMjIlMEElMEElMjMlMjA0LWJpdCUyMHF1YW50aXphdGlvbiUyMGNvbmZpZ3VyYXRpb24lMEFibmJfY29uZmlnJTIwJTNEJTIwQml0c0FuZEJ5dGVzQ29uZmlnKCUwQSUyMCUyMCUyMCUyMGxvYWRfaW5fNGJpdCUzRFRydWUlMkMlMEElMjAlMjAlMjAlMjBibmJfNGJpdF91c2VfZG91YmxlX3F1YW50JTNEVHJ1ZSUyQyUwQSUyMCUyMCUyMCUyMGJuYl80Yml0X3F1YW50X3R5cGUlM0QlMjJuZjQlMjIlMkMlMEElMjAlMjAlMjAlMjBibmJfNGJpdF9jb21wdXRlX2R0eXBlJTNEdG9yY2guZmxvYXQxNiUyQyUwQSklMEElMEFtb2RlbCUyMCUzRCUyMENvbFF3ZW4yRm9yUmV0cmlldmFsLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjBtb2RlbF9uYW1lJTJDJTBBJTIwJTIwJTIwJTIwcXVhbnRpemF0aW9uX2NvbmZpZyUzRGJuYl9jb25maWclMkMlMEElMjAlMjAlMjAlMjBkZXZpY2VfbWFwJTNEJTIyYXV0byUyMiUyQyUwQSkuZXZhbCgpJTBBJTBBcHJvY2Vzc29yJTIwJTNEJTIwQ29sUXdlbjJQcm9jZXNzb3IuZnJvbV9wcmV0cmFpbmVkKG1vZGVsX25hbWUpJTBBJTBBdXJsMSUyMCUzRCUyMCUyMmh0dHBzJTNBJTJGJTJGdXBsb2FkLndpa2ltZWRpYS5vcmclMkZ3aWtpcGVkaWElMkZjb21tb25zJTJGOCUyRjg5JTJGVVMtb3JpZ2luYWwtRGVjbGFyYXRpb24tMTc3Ni5qcGclMjIlMEF1cmwyJTIwJTNEJTIwJTIyaHR0cHMlM0ElMkYlMkZ1cGxvYWQud2lraW1lZGlhLm9yZyUyRndpa2lwZWRpYSUyRmNvbW1vbnMlMkZ0aHVtYiUyRjQlMkY0YyUyRlJvbWVvYW5kanVsaWV0MTU5Ny5qcGclMkY1MDBweC1Sb21lb2FuZGp1bGlldDE1OTcuanBnJTIyJTBBJTBBaW1hZ2VzJTIwJTNEJTIwJTVCJTBBJTIwJTIwJTIwJTIwSW1hZ2Uub3BlbihyZXF1ZXN0cy5nZXQodXJsMSUyQyUyMHN0cmVhbSUzRFRydWUpLnJhdyklMkMlMEElMjAlMjAlMjAlMjBJbWFnZS5vcGVuKHJlcXVlc3RzLmdldCh1cmwyJTJDJTIwc3RyZWFtJTNEVHJ1ZSkucmF3KSUyQyUwQSU1RCUwQSUwQXF1ZXJpZXMlMjAlM0QlMjAlNUIlMEElMjAlMjAlMjAlMjAlMjJXaGVuJTIwd2FzJTIwdGhlJTIwVW5pdGVkJTIwU3RhdGVzJTIwRGVjbGFyYXRpb24lMjBvZiUyMEluZGVwZW5kZW5jZSUyMHByb2NsYWltZWQlM0YlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjJXaG8lMjBwcmludGVkJTIwdGhlJTIwZWRpdGlvbiUyMG9mJTIwUm9tZW8lMjBhbmQlMjBKdWxpZXQlM0YlMjIlMkMlMEElNUQlMEElMEElMjMlMjBQcm9jZXNzJTIwdGhlJTIwaW5wdXRzJTBBaW5wdXRzX2ltYWdlcyUyMCUzRCUyMHByb2Nlc3NvcihpbWFnZXMlM0RpbWFnZXMlMkMlMjByZXR1cm5fdGVuc29ycyUzRCUyMnB0JTIyKS50byhtb2RlbC5kZXZpY2UpJTBBaW5wdXRzX3RleHQlMjAlM0QlMjBwcm9jZXNzb3IodGV4dCUzRHF1ZXJpZXMlMkMlMjByZXR1cm5fdGVuc29ycyUzRCUyMnB0JTIyKS50byhtb2RlbC5kZXZpY2UpJTBBJTBBJTIzJTIwRm9yd2FyZCUyMHBhc3MlMEF3aXRoJTIwdG9yY2gubm9fZ3JhZCgpJTNBJTBBJTIwJTIwJTIwJTIwaW1hZ2VfZW1iZWRkaW5ncyUyMCUzRCUyMG1vZGVsKCoqaW5wdXRzX2ltYWdlcykuZW1iZWRkaW5ncyUwQSUyMCUyMCUyMCUyMHF1ZXJ5X2VtYmVkZGluZ3MlMjAlM0QlMjBtb2RlbCgqKmlucHV0c190ZXh0KS5lbWJlZGRpbmdzJTBBJTBBJTIzJTIwU2NvcmUlMjB0aGUlMjBxdWVyaWVzJTIwYWdhaW5zdCUyMHRoZSUyMGltYWdlcyUwQXNjb3JlcyUyMCUzRCUyMHByb2Nlc3Nvci5zY29yZV9yZXRyaWV2YWwocXVlcnlfZW1iZWRkaW5ncyUyQyUyMGltYWdlX2VtYmVkZGluZ3MpJTBBJTBBcHJpbnQoJTIyUmV0cmlldmFsJTIwc2NvcmVzJTIwKHF1ZXJ5JTIweCUyMGltYWdlKSUzQSUyMiklMEFwcmludChzY29yZXMp",highlighted:`<span class="hljs-keyword">import</span> requests
<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> PIL <span class="hljs-keyword">import</span> Image

<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> BitsAndBytesConfig, ColQwen2ForRetrieval, ColQwen2Processor


model_name = <span class="hljs-string">&quot;vidore/colqwen2-v1.0-hf&quot;</span>

<span class="hljs-comment"># 4-bit quantization configuration</span>
bnb_config = BitsAndBytesConfig(
    load_in_4bit=<span class="hljs-literal">True</span>,
    bnb_4bit_use_double_quant=<span class="hljs-literal">True</span>,
    bnb_4bit_quant_type=<span class="hljs-string">&quot;nf4&quot;</span>,
    bnb_4bit_compute_dtype=torch.float16,
)

model = ColQwen2ForRetrieval.from_pretrained(
    model_name,
    quantization_config=bnb_config,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
).<span class="hljs-built_in">eval</span>()

processor = ColQwen2Processor.from_pretrained(model_name)

url1 = <span class="hljs-string">&quot;https://upload.wikimedia.org/wikipedia/commons/8/89/US-original-Declaration-1776.jpg&quot;</span>
url2 = <span class="hljs-string">&quot;https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Romeoandjuliet1597.jpg/500px-Romeoandjuliet1597.jpg&quot;</span>

images = [
    Image.<span class="hljs-built_in">open</span>(requests.get(url1, stream=<span class="hljs-literal">True</span>).raw),
    Image.<span class="hljs-built_in">open</span>(requests.get(url2, stream=<span class="hljs-literal">True</span>).raw),
]

queries = [
    <span class="hljs-string">&quot;When was the United States Declaration of Independence proclaimed?&quot;</span>,
    <span class="hljs-string">&quot;Who printed the edition of Romeo and Juliet?&quot;</span>,
]

<span class="hljs-comment"># Process the inputs</span>
inputs_images = processor(images=images, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(model.device)
inputs_text = processor(text=queries, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(model.device)

<span class="hljs-comment"># Forward pass</span>
<span class="hljs-keyword">with</span> torch.no_grad():
    image_embeddings = model(**inputs_images).embeddings
    query_embeddings = model(**inputs_text).embeddings

<span class="hljs-comment"># Score the queries against the images</span>
scores = processor.score_retrieval(query_embeddings, image_embeddings)

<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Retrieval scores (query x image):&quot;</span>)
<span class="hljs-built_in">print</span>(scores)`,lang:"python",wrap:!1});var b=e(M,4);a(b,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMENvbFF3ZW4yRm9yUmV0cmlldmFsJTJDJTIwQ29sUXdlbjJQcm9jZXNzb3IlMEFmcm9tJTIwdHJhbnNmb3JtZXJzLnV0aWxzLmltcG9ydF91dGlscyUyMGltcG9ydCUyMGlzX2ZsYXNoX2F0dG5fMl9hdmFpbGFibGUlMEElMEElMEFtb2RlbF9uYW1lJTIwJTNEJTIwJTIyU2FoaWwtS2FiaXIlMkZjb2xxd2VuMi41LXYwLjItaGYlMjIlMjAlMjMlMjBBbiUyMGV4aXN0aW5nJTIwY29tcGF0aWJsZSUyMGNoZWNrcG9pbnQlMEElMEFtb2RlbCUyMCUzRCUyMENvbFF3ZW4yRm9yUmV0cmlldmFsLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjBtb2RlbF9uYW1lJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBhdHRuX2ltcGxlbWVudGF0aW9uJTNEJTIyZmxhc2hfYXR0ZW50aW9uXzIlMjIlMjBpZiUyMGlzX2ZsYXNoX2F0dG5fMl9hdmFpbGFibGUoKSUyMGVsc2UlMjAlMjJzZHBhJTIyJTBBKSUwQXByb2Nlc3NvciUyMCUzRCUyMENvbFF3ZW4yUHJvY2Vzc29yLmZyb21fcHJldHJhaW5lZChtb2RlbF9uYW1lKQ==",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> ColQwen2ForRetrieval, ColQwen2Processor
<span class="hljs-keyword">from</span> transformers.utils.import_utils <span class="hljs-keyword">import</span> is_flash_attn_2_available


model_name = <span class="hljs-string">&quot;Sahil-Kabir/colqwen2.5-v0.2-hf&quot;</span> <span class="hljs-comment"># An existing compatible checkpoint</span>

model = ColQwen2ForRetrieval.from_pretrained(
    model_name,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
    attn_implementation=<span class="hljs-string">&quot;flash_attention_2&quot;</span> <span class="hljs-keyword">if</span> is_flash_attn_2_available() <span class="hljs-keyword">else</span> <span class="hljs-string">&quot;sdpa&quot;</span>
)
processor = ColQwen2Processor.from_pretrained(model_name)`,lang:"python",wrap:!1});var _=e(b,2);t(_,{title:"Notes",local:"notes",headingTag:"h2"});var v=e(_,4);t(v,{title:"ColQwen2Config",local:"transformers.ColQwen2Config",headingTag:"h2"});var m=e(v,2),T=i(m);r(T,{name:"class transformers.ColQwen2Config",anchor:"transformers.ColQwen2Config",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/colqwen2/configuration_colqwen2.py#L28",parameters:[{name:"transformers_version",val:": str | None = None"},{name:"architectures",val:": list[str] | None = None"},{name:"output_hidden_states",val:": bool | None = False"},{name:"return_dict",val:": bool | None = True"},{name:"dtype",val:": str | torch.dtype | None = None"},{name:"chunk_size_feed_forward",val:": int = 0"},{name:"is_encoder_decoder",val:": bool = False"},{name:"id2label",val:": dict[int, str] | dict[str, str] | None = None"},{name:"label2id",val:": dict[str, int] | dict[str, str] | None = None"},{name:"problem_type",val:": Literal['regression', 'single_label_classification', 'multi_label_classification'] | None = None"},{name:"vlm_config",val:": dict | transformers.configuration_utils.PreTrainedConfig | None = None"},{name:"embedding_dim",val:": int = 128"},{name:"initializer_range",val:": float = 0.02"}],parametersDescription:[{anchor:"transformers.ColQwen2Config.vlm_config",description:`<strong>vlm_config</strong> (<code>Union[dict, ~configuration_utils.PreTrainedConfig]</code>, <em>optional</em>) &#x2014;
The config object or dictionary of the vision-language backbone.`,name:"vlm_config"},{anchor:"transformers.ColQwen2Config.embedding_dim",description:`<strong>embedding_dim</strong> (<code>int</code>, <em>optional</em>, defaults to <code>128</code>) &#x2014;
Dimensionality of the embeddings and hidden states.`,name:"embedding_dim"},{anchor:"transformers.ColQwen2Config.initializer_range",description:`<strong>initializer_range</strong> (<code>float</code>, <em>optional</em>, defaults to <code>0.02</code>) &#x2014;
The standard deviation of the truncated_normal_initializer for initializing all weight matrices.`,name:"initializer_range"}]});var q=e(T,6);O(q,{anchor:"transformers.ColQwen2Config.example",children:(o,s)=>{var n=se(),k=e(u(n),2);a(k,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5tb2RlbHMuY29scXdlbjIlMjBpbXBvcnQlMjBDb2xRd2VuMkNvbmZpZyUyQyUyMENvbFF3ZW4yRm9yUmV0cmlldmFsJTBBJTBBY29uZmlnJTIwJTNEJTIwQ29sUXdlbjJDb25maWcoKSUwQW1vZGVsJTIwJTNEJTIwQ29sUXdlbjJGb3JSZXRyaWV2YWwoY29uZmlnKQ==",highlighted:`<span class="hljs-keyword">from</span> transformers.models.colqwen2 <span class="hljs-keyword">import</span> ColQwen2Config, ColQwen2ForRetrieval

config = ColQwen2Config()
model = ColQwen2ForRetrieval(config)`,lang:"python",wrap:!1}),l(o,n)},$$slots:{default:!0}}),c(m);var J=e(m,2);t(J,{title:"ColQwen2Processor",local:"transformers.ColQwen2Processor",headingTag:"h2"});var p=e(J,2),j=i(p);r(j,{name:"class transformers.ColQwen2Processor",anchor:"transformers.ColQwen2Processor",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/colqwen2/processing_colqwen2.py#L41",parameters:[{name:"image_processor",val:" = None"},{name:"tokenizer",val:" = None"},{name:"chat_template",val:" = None"},{name:"visual_prompt_prefix",val:": str | None = None"},{name:"query_prefix",val:": str | None = None"},{name:"**kwargs",val:""}],parametersDescription:[{anchor:"transformers.ColQwen2Processor.image_processor",description:`<strong>image_processor</strong> (<code>Qwen2VLImageProcessor</code>) &#x2014;
The image processor is a required input.`,name:"image_processor"},{anchor:"transformers.ColQwen2Processor.tokenizer",description:`<strong>tokenizer</strong> (<code>Qwen2Tokenizer</code>) &#x2014;
The tokenizer is a required input.`,name:"tokenizer"},{anchor:"transformers.ColQwen2Processor.chat_template",description:`<strong>chat_template</strong> (<code>str</code>) &#x2014;
A Jinja template to convert lists of messages in a chat into a tokenizable string.`,name:"chat_template"},{anchor:"transformers.ColQwen2Processor.visual_prompt_prefix",description:`<strong>visual_prompt_prefix</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;|im_start|&gt;user\\n&lt;|vision_start|&gt;&lt;|image_pad|&gt;&lt;|vision_end|&gt;Describe the image.&lt;|im_end|&gt;&lt;|endoftext|&gt;&quot;</code>) &#x2014;
A string that gets tokenized and prepended to the image tokens.`,name:"visual_prompt_prefix"},{anchor:"transformers.ColQwen2Processor.query_prefix",description:`<strong>query_prefix</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;Query -- &quot;</code>):
A prefix to be used for the query.`,name:"query_prefix"}]});var U=e(j,6),N=i(U);r(N,{name:"__call__",anchor:"transformers.ColQwen2Processor.__call__",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/colqwen2/processing_colqwen2.py#L74",parameters:[{name:"images",val:": typing.Union[ForwardRef('PIL.Image.Image'), numpy.ndarray, ForwardRef('torch.Tensor'), list['PIL.Image.Image'], list[numpy.ndarray], list['torch.Tensor'], NoneType] = None"},{name:"text",val:": str | list[str] | list[list[str]] = None"},{name:"suffix",val:": str | None = None"},{name:"**kwargs",val:": *<class 'transformers.processing_utils.ProcessingKwargs'>"}],parametersDescription:[{anchor:"transformers.ColQwen2Processor.__call__.images",description:`<strong>images</strong> (<code>Union[PIL.Image.Image, numpy.ndarray, torch.Tensor, list[PIL.Image.Image], list[numpy.ndarray], list[torch.Tensor]]</code>, <em>optional</em>) &#x2014;
Image to preprocess. Expects a single or batch of images with pixel values ranging from 0 to 255. If
passing in images with pixel values between 0 and 1, set <code>do_rescale=False</code>.`,name:"images"},{anchor:"transformers.ColQwen2Processor.__call__.text",description:`<strong>text</strong> (<code>Union[str, list[str], list[list[str]]]</code>, <em>optional</em>) &#x2014;
The sequence or batch of sequences to be encoded. Each sequence can be a string or a list of strings
(pretokenized string). If you pass a pretokenized input, set <code>is_split_into_words=True</code> to avoid ambiguity with batched inputs.`,name:"text"},{anchor:"transformers.ColQwen2Processor.__call__.suffix",description:`<strong>suffix</strong> (<code>str | list[str] | list[list[str]]</code>, <em>optional</em>) &#x2014;
The suffix appended to all input texts.`,name:"suffix"},{anchor:"transformers.ColQwen2Processor.__call__.return_mm_token_type_ids",description:`<strong>return_mm_token_type_ids</strong> (<code>bool</code>, <em>kwargs</em>) &#x2014;
Whether to return multimodal token type ids indicating multimodal placeholder token positions.`,name:"return_mm_token_type_ids"},{anchor:"transformers.ColQwen2Processor.__call__.return_text_replacement_offsets",description:`<strong>return_text_replacement_offsets</strong> (<code>bool</code>, <em>kwargs</em>) &#x2014;
Whether to return character offsets for each multimodal placeholder and its replacement.`,name:"return_text_replacement_offsets"},{anchor:"transformers.ColQwen2Processor.__call__.return_tensors",description:`<strong>return_tensors</strong> (<code>str</code> or <a href="/docs/transformers/v5.27.0/en/internal/file_utils#transformers.TensorType">TensorType</a>, <em>optional</em>) &#x2014;
If set, will return tensors of a particular framework. Acceptable values are:
<ul>
<li><code>&apos;pt&apos;</code>: Return PyTorch <code>torch.Tensor</code> objects.</li>
<li><code>&apos;np&apos;</code>: Return NumPy <code>np.ndarray</code> objects.</li>
</ul>`,name:"return_tensors"},{anchor:"transformers.ColQwen2Processor.__call__.*kwargs",description:`*<strong>*kwargs</strong> (<a href="/docs/transformers/v5.27.0/en/main_classes/processors#transformers.ProcessingKwargs">ProcessingKwargs</a>, <em>optional</em>) &#x2014;
Additional processing options for each modality (text, images, videos, audio). Model-specific parameters
are listed above; see the TypedDict class for the complete list of supported arguments.`,name:"*kwargs"}],returnDescription:`
<p>A <a
  href="/docs/transformers/v5.27.0/en/main_classes/feature_extractor#transformers.BatchFeature"
>BatchFeature</a> with the following fields:</p>
<ul>
<li><strong>input_ids</strong> — List of token ids to be fed to a model. Returned when <code>text</code> is not <code>None</code>. If <code>suffix</code>
is provided, the <code>input_ids</code> will also contain the suffix input ids.</li>
<li><strong>attention_mask</strong> — List of indices specifying which tokens should be attended to by the model (when
<code>return_attention_mask=True</code> or if <em>“attention_mask”</em> is in <code>self.model_input_names</code> and if <code>text</code> is not
<code>None</code>).</li>
<li><strong>pixel_values</strong> — Pixel values to be fed to a model. Returned when <code>images</code> is not <code>None</code>.</li>
<li><strong>labels</strong> — Labels compatible with training if <code>suffix</code> is not None</li>
</ul>
`,returnType:`
<p><a
  href="/docs/transformers/v5.27.0/en/main_classes/feature_extractor#transformers.BatchFeature"
>BatchFeature</a></p>
`}),c(U),c(p);var C=e(p,2);t(C,{title:"ColQwen2ForRetrieval",local:"transformers.ColQwen2ForRetrieval",headingTag:"h2"});var h=e(C,2),Z=i(h);r(Z,{name:"class transformers.ColQwen2ForRetrieval",anchor:"transformers.ColQwen2ForRetrieval",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/colqwen2/modeling_colqwen2.py#L98",parameters:[{name:"config",val:": ColQwen2Config"}],parametersDescription:[{anchor:"transformers.ColQwen2ForRetrieval.config",description:`<strong>config</strong> (<a href="/docs/transformers/v5.27.0/en/model_doc/colqwen2#transformers.ColQwen2Config">ColQwen2Config</a>) &#x2014;
Model configuration class with all the parameters of the model. Initializing with a config file does not
load the weights associated with the model, only the configuration. Check out the
<a href="/docs/transformers/v5.27.0/en/main_classes/model#transformers.PreTrainedModel.from_pretrained">from_pretrained()</a> method to load the model weights.`,name:"config"}]});var W=e(Z,12),I=i(W);r(I,{name:"forward",anchor:"transformers.ColQwen2ForRetrieval.forward",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/colqwen2/modeling_colqwen2.py#L112",parameters:[{name:"input_ids",val:": typing.Optional[torch.LongTensor] = None"},{name:"attention_mask",val:": typing.Optional[torch.Tensor] = None"},{name:"position_ids",val:": typing.Optional[torch.LongTensor] = None"},{name:"cache",val:": transformers.cache_utils.Cache | None = None"},{name:"labels",val:": typing.Optional[torch.LongTensor] = None"},{name:"inputs_embeds",val:": typing.Optional[torch.Tensor] = None"},{name:"use_cache",val:": bool | None = None"},{name:"output_attentions",val:": bool | None = None"},{name:"output_hidden_states",val:": bool | None = None"},{name:"return_dict",val:": bool | None = None"},{name:"pixel_values",val:": typing.Optional[torch.Tensor] = None"},{name:"image_grid_thw",val:": typing.Optional[torch.LongTensor] = None"},{name:"**kwargs",val:""}],parametersDescription:[{anchor:"transformers.ColQwen2ForRetrieval.forward.input_ids",description:`<strong>input_ids</strong> (<code>torch.LongTensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
Indices of input sequence tokens in the vocabulary. Padding will be ignored by default.
<p>Indices can be obtained using <a href="/docs/transformers/v5.27.0/en/model_doc/auto#transformers.AutoTokenizer">AutoTokenizer</a>. See <a href="/docs/transformers/v5.27.0/en/internal/tokenization_utils#transformers.PreTrainedTokenizerBase.encode">PreTrainedTokenizer.encode()</a> and
<a href="/docs/transformers/v5.27.0/en/internal/tokenization_utils#transformers.PreTrainedTokenizerBase.__call__">PreTrainedTokenizer.<strong>call</strong>()</a> for details.</p>
<p><a href="../glossary#input-ids">What are input IDs?</a></p>`,name:"input_ids"},{anchor:"transformers.ColQwen2ForRetrieval.forward.attention_mask",description:`<strong>attention_mask</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
Mask to avoid performing attention on padding token indices. Mask values selected in <code>[0, 1]</code>:
<ul>
<li>1 for tokens that are <strong>not masked</strong>,</li>
<li>0 for tokens that are <strong>masked</strong>.</li>
</ul>
<p><a href="../glossary#attention-mask">What are attention masks?</a></p>`,name:"attention_mask"},{anchor:"transformers.ColQwen2ForRetrieval.forward.position_ids",description:`<strong>position_ids</strong> (<code>torch.LongTensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
Indices of positions of each input sequence tokens in the position embeddings. Selected in the range <code>[0, config.n_positions - 1]</code>.
<p><a href="../glossary#position-ids">What are position IDs?</a></p>`,name:"position_ids"},{anchor:"transformers.ColQwen2ForRetrieval.forward.cache",description:`<strong>cache</strong> (<code>~cache_utils.Cache</code>, <em>optional</em>) &#x2014;
Pre-computed hidden-states (key and values in the self-attention blocks and in the cross-attention
blocks) that can be used to speed up sequential decoding. This typically consists in the <code>cache</code>
returned by the model at a previous stage of decoding, when <code>use_cache=True</code> or <code>config.use_cache=True</code>.
<p>Only <a href="/docs/transformers/v5.27.0/en/internal/generation_utils#transformers.Cache">Cache</a> instance is allowed as input, see our <a href="https://huggingface.co/docs/transformers/en/kv_cache" rel="nofollow">kv cache guide</a>.
If no <code>cache</code> are passed, <a href="/docs/transformers/v5.27.0/en/internal/generation_utils#transformers.DynamicCache">DynamicCache</a> will be initialized by default.</p>
<p>The model will output the same cache format that is fed as input.</p>
<p>If <code>cache</code> are used, the user is expected to input only unprocessed <code>input_ids</code> (those that don&#x2019;t
have their past key value states given to this model) of shape <code>(batch_size, unprocessed_length)</code> instead of all <code>input_ids</code>
of shape <code>(batch_size, sequence_length)</code>.</p>`,name:"cache"},{anchor:"transformers.ColQwen2ForRetrieval.forward.labels",description:`<strong>labels</strong> (<code>torch.LongTensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
Labels for computing the masked language modeling loss. Indices should either be in <code>[0, ..., config.vocab_size]</code> or -100 (see <code>input_ids</code> docstring). Tokens with indices set to <code>-100</code> are ignored
(masked), the loss is only computed for the tokens with labels in <code>[0, ..., config.vocab_size]</code>.`,name:"labels"},{anchor:"transformers.ColQwen2ForRetrieval.forward.inputs_embeds",description:`<strong>inputs_embeds</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length, hidden_size)</code>, <em>optional</em>) &#x2014;
Optionally, instead of passing <code>input_ids</code> you can choose to directly pass an embedded representation. This
is useful if you want more control over how to convert <code>input_ids</code> indices into associated vectors than the
model&#x2019;s internal embedding lookup matrix.`,name:"inputs_embeds"},{anchor:"transformers.ColQwen2ForRetrieval.forward.use_cache",description:`<strong>use_cache</strong> (<code>bool</code>, <em>optional</em>) &#x2014;
If set to <code>True</code>, <code>cache</code> key value states are returned and can be used to speed up decoding (see
<code>cache</code>).`,name:"use_cache"},{anchor:"transformers.ColQwen2ForRetrieval.forward.output_attentions",description:`<strong>output_attentions</strong> (<code>bool</code>, <em>optional</em>) &#x2014;
Whether or not to return the attentions tensors of all attention layers. See <code>attentions</code> under returned
tensors for more detail.`,name:"output_attentions"},{anchor:"transformers.ColQwen2ForRetrieval.forward.output_hidden_states",description:`<strong>output_hidden_states</strong> (<code>bool</code>, <em>optional</em>) &#x2014;
Whether or not to return the hidden states of all layers. See <code>hidden_states</code> under returned tensors for
more detail.`,name:"output_hidden_states"},{anchor:"transformers.ColQwen2ForRetrieval.forward.return_dict",description:`<strong>return_dict</strong> (<code>bool</code>, <em>optional</em>) &#x2014;
Whether or not to return a <a href="/docs/transformers/v5.27.0/en/main_classes/output#transformers.utils.ModelOutput">ModelOutput</a> instead of a plain tuple.`,name:"return_dict"},{anchor:"transformers.ColQwen2ForRetrieval.forward.pixel_values",description:`<strong>pixel_values</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, num_channels, image_size, image_size)</code>, <em>optional</em>) &#x2014;
The tensors corresponding to the input images. Pixel values can be obtained using
<code>image_processor_class</code>. See <code>image_processor_class.__call__</code> for details (<code>processor_class</code> uses
<code>image_processor_class</code> for processing images).`,name:"pixel_values"},{anchor:"transformers.ColQwen2ForRetrieval.forward.image_grid_thw",description:`<strong>image_grid_thw</strong> (<code>torch.LongTensor</code> of shape <code>(num_images, 3)</code>, <em>optional</em>) &#x2014;
The temporal, height and width of feature shape of each image in LLM.`,name:"image_grid_thw"}],returnDescription:`
<p>A <code>ColQwen2ForRetrievalOutput</code> or a tuple of
<code>torch.Tensor</code> (if <code>return_dict=False</code> is passed or when <code>config.return_dict=False</code>) comprising various
elements depending on the configuration (<code>None</code>) and inputs.</p>
`,returnType:`
<p><code>ColQwen2ForRetrievalOutput</code> or <code>tuple(torch.Tensor)</code></p>
`});var x=e(I,4);K(x,{children:(o,s)=>{var n=te();l(o,n)},$$slots:{default:!0}}),R(2),c(W),c(h);var G=e(h,2);S(G,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/model_doc/colqwen2.md"}),R(2),l(F,g),D()}export{pe as component};
