import"../chunks/DsnmJJEf.js";import{i as fe,h as be,C as Ie,H as o,b as n,D as t,E as Ce,s as _e}from"../chunks/C-zxg7TS.js";import{p as ve,o as Ve,s as e,f as re,a as c,b as Ze,c as a,d as M,r as l,n as d}from"../chunks/DGxd7hEC.js";import{T as w}from"../chunks/DY7TaSHf.js";import{E as ce}from"../chunks/4UE8NGiU.js";const Be='{"title":"VibeVoice","local":"vibevoice","sections":[{"title":"Overview","local":"overview","sections":[],"depth":2},{"title":"Architecture","local":"architecture","sections":[],"depth":2},{"title":"Key Features","local":"key-features","sections":[],"depth":2},{"title":"Usage","local":"usage","sections":[{"title":"Setup","local":"setup","sections":[],"depth":3},{"title":"Loading the model","local":"loading-the-model","sections":[],"depth":3},{"title":"Text-to-speech (TTS)","local":"text-to-speech-tts","sections":[],"depth":3},{"title":"TTS voice cloning","local":"tts-voice-cloning","sections":[],"depth":3},{"title":"Generating a podcast from a script","local":"generating-a-podcast-from-a-script","sections":[],"depth":3},{"title":"Batched inference","local":"batched-inference","sections":[],"depth":3},{"title":"Pipeline usage","local":"pipeline-usage","sections":[],"depth":3},{"title":"Training","local":"training","sections":[],"depth":3},{"title":"Torch compile","local":"torch-compile","sections":[],"depth":3}],"depth":2},{"title":"VibeVoiceConfig","local":"transformers.VibeVoiceConfig","sections":[],"depth":2},{"title":"VibeVoiceDiffusionHeadConfig","local":"transformers.VibeVoiceDiffusionHeadConfig","sections":[],"depth":2},{"title":"VibeVoiceProcessor","local":"transformers.VibeVoiceProcessor","sections":[],"depth":2},{"title":"VibeVoiceForConditionalGeneration","local":"transformers.VibeVoiceForConditionalGeneration","sections":[],"depth":2},{"title":"VibeVoiceModel","local":"transformers.VibeVoiceModel","sections":[],"depth":2}],"depth":1}';var Ae=M('<meta name="hf:doc:metadata"/>'),de=M(`<p>Although the recipe for forward pass needs to be defined within this function, one should call the <code>Module</code> instance afterwards instead of this since the former takes care of running the pre and post processing steps while
the latter silently ignores them.</p>`),Ge=M("<p>Example:</p> <!>",1),ke=M(`<p>Most generation-controlling parameters are set in <code>generation_config</code> which, if not passed, will be set to the
model’s default generation configuration. You can override any <code>generation_config</code> by passing the corresponding
parameters to generate(), e.g. <code>.generate(inputs, num_beams=4, do_sample=True)</code>.</p> <p>For an overview of generation strategies and code examples, check out the <a href="../generation_strategies">following
guide</a>.</p>`,1),We=M(`<p></p> <p><em>This model was published in HF papers on 2025-08-26 and contributed to Hugging Face Transformers on 2026-08-27.</em></p> <!> <!> <div class="flex flex-wrap space-x-1"><img alt="FlashAttention" src="https://img.shields.io/badge/%E2%9A%A1%EF%B8%8E%20FlashAttention-eae0c8?style=flat"/> <img alt="SDPA" src="https://img.shields.io/badge/SDPA-DE3412?style=flat&amp;logo=pytorch&amp;logoColor=white"/></div> <!> <p><a href="https://huggingface.co/papers/2508.19205" rel="nofollow">VibeVoice</a> is a novel framework for synthesizing high-fidelity, long-form speech with multiple speakers by employing a next-token diffusion approach within a Large Language Model (LLM) structure. It’s designed to capture the authentic conversational “vibe” and is particularly suited for generating audio content like podcasts and multi-participant audiobooks.</p> <p>Two model checkpoints are available at:</p> <ul><li><a href="https://huggingface.co/vibevoice/VibeVoice-1.5B-hf" rel="nofollow">vibevoice/VibeVoice-1.5B-hf</a></li> <li><a href="https://huggingface.co/vibevoice/VibeVoice-7B-hf" rel="nofollow">vibevoice/VibeVoice-7B-hf</a></li></ul> <p>This model was contributed by <a href="https://huggingface.co/bezzam" rel="nofollow">Eric Bezzam</a>.</p> <!> <div class="flex justify-center"><img src="https://huggingface.co/datasets/bezzam/documentation-images/resolve/main/vibevoice_arch.png"/></div> <p>The VibeVoice framework integrates three key components:</p> <ol><li><strong>Continuous Speech Tokenizers:</strong> Specialized <a href="./vibevoice_acoustic_tokenizer">acoustic</a> and semantic tokenizers, where the acoustic tokenizer uses a $\\sigma$-VAE to achieve ultra-low compression (7.5 tokens/sec, 3200x) for scalability and fidelity, and the semantic tokenizer uses an ASR proxy task for content-centric feature extraction.</li> <li><strong>Large Language Model (LLM):</strong> Uses Qwen2.5 (in 1.5B and 7B versions) as its core sequence model.</li> <li><strong>Token-Level Diffusion Head:</strong> conditioned on the LLM’s hidden state and responsible for predicting the continuous VAE features in a streaming fashion.</li></ol> <p>The original VibeVoice-1.5B checkpoint is available under the <a href="https://huggingface.co/microsoft/VibeVoice-1.5B" rel="nofollow">Microsoft</a> organization on Hugging Face.</p> <!> <ul><li><strong>Long-Form Synthesis</strong>: Can synthesize up to 90 minutes multi-speaker conversational speech.</li> <li><strong>Multi-Speaker Dialogue</strong>: Capable of synthesizing audio with a maximum of 4 speakers.</li> <li><strong>State-of-the-Art Quality</strong>: Outperforms baselines on both subjective and objective metrics.</li> <li><strong>High Compression</strong>: Achieved by a novel acoustic tokenizer operating at an ultra-low 7.5 Hz frame rate.</li> <li><strong>Scalable LLM</strong>: Scaling the core LLM from 1.5B to 7B significantly improves perceptual quality.</li></ul> <!> <!> <p>A noise scheduler is needed as audio generation relies on a diffusion process. The easiest approach (and as done by the model developers) is to use a noise scheduler from the <code>diffusers</code> library. By default, the model will create a noise scheduler with <code>diffusers</code> internally.</p> <!> <!> <!> <!> <!> <!> <p>A voice can be cloned by providing a reference audio alongside the text within the chat template dictionary.</p> <!> <!> <p>Below is an example to generate a conversation between two speakers, whose voices are cloned by providing a reference audio for each unique role ID in the chat template.</p> <p>The example below also used the <code>monitor_progress</code> option to track the generation progress.</p> <!> <!> <p>For batch processing, a list of conversations can be passed to <code>processor.apply_chat_template</code>:</p> <!> <!> <p>VibeVoice can also be loaded as a pipeline. We also show below how the diffusion parameters can be adjusted.</p> <!> <!> <p>VibeVoice can be trained with the loss outputted by the model.</p> <!> <!> <p>The model can be compiled with <code>torch.compile</code> for faster inference. A few warmup runs are needed before the compiled model reaches full speed.</p> <p>On an A100 with batch size 4, we observed a ~1.5x speed-up between compiled vs. non-compiled inference, see <a href="https://gist.github.com/ebezzam/c45b9fdee65f3029e17d566e30c59399" rel="nofollow">this script</a>.</p> <!> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>This is the configuration class to store the configuration of a VibeVoiceForConditionalGeneration. It is used to instantiate a Vibevoice
model according to the specified arguments, defining the model architecture. Instantiating a configuration with the
defaults will yield a similar configuration to that of the <a href="https://huggingface.co/vibevoice/VibeVoice-1.5B-hf" rel="nofollow">vibevoice/VibeVoice-1.5B-hf</a></p> <p>Configuration objects inherit from <a href="/docs/transformers/v5.27.0/en/main_classes/configuration#transformers.PreTrainedConfig">PreTrainedConfig</a> and can be used to control the model outputs. Read the
documentation from <a href="/docs/transformers/v5.27.0/en/main_classes/configuration#transformers.PreTrainedConfig">PreTrainedConfig</a> for more information.</p> <!></div> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>This is the configuration class to store the configuration of a VibeVoiceForConditionalGeneration. It is used to instantiate a Vibevoice
model according to the specified arguments, defining the model architecture. Instantiating a configuration with the
defaults will yield a similar configuration to that of the <a href="https://huggingface.co/vibevoice/VibeVoice-1.5B-hf" rel="nofollow">vibevoice/VibeVoice-1.5B-hf</a></p> <p>Configuration objects inherit from <a href="/docs/transformers/v5.27.0/en/main_classes/configuration#transformers.PreTrainedConfig">PreTrainedConfig</a> and can be used to control the model outputs. Read the
documentation from <a href="/docs/transformers/v5.27.0/en/main_classes/configuration#transformers.PreTrainedConfig">PreTrainedConfig</a> for more information.</p></div> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Constructs a VibeVoiceProcessor which wraps a feature extractor and a tokenizer into a single processor.</p> <p><a href="/docs/transformers/v5.27.0/en/model_doc/vibevoice#transformers.VibeVoiceProcessor">VibeVoiceProcessor</a> offers all the functionalities of <a href="/docs/transformers/v5.27.0/en/model_doc/vibevoice_acoustic_tokenizer#transformers.VibeVoiceAcousticTokenizerFeatureExtractor">VibeVoiceAcousticTokenizerFeatureExtractor</a> and <a href="/docs/transformers/v5.27.0/en/model_doc/qwen2#transformers.Qwen2Tokenizer">Qwen2TokenizerFast</a>. See the <a href="/docs/transformers/v5.27.0/en/model_doc/vibevoice_acoustic_tokenizer#transformers.VibeVoiceAcousticTokenizerFeatureExtractor">~VibeVoiceAcousticTokenizerFeatureExtractor</a> and <a href="/docs/transformers/v5.27.0/en/model_doc/qwen2#transformers.Qwen2Tokenizer">~Qwen2TokenizerFast</a> for more information.</p> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!></div></div> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>The VibeVoice model, which consists of a language model, audio tokenizers, connectors, and a diffusion head.</p> <p>This model inherits from <a href="/docs/transformers/v5.27.0/en/main_classes/model#transformers.PreTrainedModel">PreTrainedModel</a>. Check the superclass documentation for the generic methods the
library implements for all its model (such as downloading or saving, resizing the input embeddings, pruning heads
etc.)</p> <p>This model is also a PyTorch <a href="https://pytorch.org/docs/stable/nn.html#torch.nn.Module" rel="nofollow">torch.nn.Module</a> subclass.
Use it as a regular PyTorch Module and refer to the PyTorch documentation for all matter related to general usage
and behavior.</p> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>The <a href="/docs/transformers/v5.27.0/en/model_doc/vibevoice#transformers.VibeVoiceForConditionalGeneration">VibeVoiceForConditionalGeneration</a> forward method, overrides the <code>__call__</code> special method.</p> <!> <ul><li><p><strong>last_hidden_state</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length, hidden_size)</code>) — Sequence of hidden-states at the output of the last layer of the model.</p> <p>If <code>cache</code> is used only the last hidden-state of the sequences of shape <code>(batch_size, 1, hidden_size)</code> is output.</p></li> <li><p><strong>cache</strong> (<code>Cache</code>, <em>optional</em>, returned when <code>use_cache=True</code> is passed or when <code>config.use_cache=True</code>) — It is a <a href="/docs/transformers/v5.27.0/en/internal/generation_utils#transformers.Cache">Cache</a> instance. For more details, see our <a href="https://huggingface.co/docs/transformers/en/kv_cache" rel="nofollow">kv cache guide</a>.</p> <p>Contains pre-computed hidden-states (key and values in the self-attention blocks and optionally if <code>config.is_encoder_decoder=True</code> in the cross-attention blocks) that can be used (see <code>cache</code> input) to speed up sequential decoding.</p></li> <li><p><strong>hidden_states</strong> (<code>tuple(torch.Tensor)</code>, <em>optional</em>, returned when <code>output_hidden_states=True</code> is passed or when <code>config.output_hidden_states=True</code>) — Tuple of <code>torch.Tensor</code> (one for the output of the embeddings, if the model has an embedding layer, +
one for the output of each layer) of shape <code>(batch_size, sequence_length, hidden_size)</code>.</p> <p>Hidden-states of the model at the output of each layer plus the optional initial embedding outputs.</p></li> <li><p><strong>attentions</strong> (<code>tuple(torch.Tensor)</code>, <em>optional</em>, returned when <code>output_attentions=True</code> is passed or when <code>config.output_attentions=True</code>) — Tuple of <code>torch.Tensor</code> (one for each layer) of shape <code>(batch_size, num_heads, sequence_length, sequence_length)</code>.</p> <p>Attentions weights after the attention softmax, used to compute the weighted average in the self-attention
heads.</p></li> <li><p><strong>loss</strong> (<code>torch.Tensor</code> of shape <code>(1,)</code>, <em>optional</em>, returned when <code>labels</code> is provided) — Language modeling loss (for next-token prediction).</p></li> <li><p><strong>logits</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length, config.vocab_size)</code>) — Prediction scores of the language modeling head (scores for each vocabulary token before SoftMax).</p></li> <li><p><strong>audio_features</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length, feature_size)</code>, <em>optional</em>) — Extracted audio features that can be used for conditioning the language model.</p></li></ul> <!></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Generates sequences of token ids for models with a language modeling head.</p> <!></div></div> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>The VibeVoice model which consists of audio tokenizers and an LLM backbone, without a language modeling head.</p> <p>This model inherits from <a href="/docs/transformers/v5.27.0/en/main_classes/model#transformers.PreTrainedModel">PreTrainedModel</a>. Check the superclass documentation for the generic methods the
library implements for all its model (such as downloading or saving, resizing the input embeddings, pruning heads
etc.)</p> <p>This model is also a PyTorch <a href="https://pytorch.org/docs/stable/nn.html#torch.nn.Module" rel="nofollow">torch.nn.Module</a> subclass.
Use it as a regular PyTorch Module and refer to the PyTorch documentation for all matter related to general usage
and behavior.</p> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>The <a href="/docs/transformers/v5.27.0/en/model_doc/vibevoice#transformers.VibeVoiceModel">VibeVoiceModel</a> forward method, overrides the <code>__call__</code> special method.</p> <!> <ul><li><p><strong>last_hidden_state</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length, hidden_size)</code>) — Sequence of hidden-states at the output of the last layer of the model.</p> <p>If <code>cache</code> is used only the last hidden-state of the sequences of shape <code>(batch_size, 1, hidden_size)</code> is output.</p></li> <li><p><strong>cache</strong> (<code>Cache</code>, <em>optional</em>, returned when <code>use_cache=True</code> is passed or when <code>config.use_cache=True</code>) — It is a <a href="/docs/transformers/v5.27.0/en/internal/generation_utils#transformers.Cache">Cache</a> instance. For more details, see our <a href="https://huggingface.co/docs/transformers/en/kv_cache" rel="nofollow">kv cache guide</a>.</p> <p>Contains pre-computed hidden-states (key and values in the self-attention blocks and optionally if <code>config.is_encoder_decoder=True</code> in the cross-attention blocks) that can be used (see <code>cache</code> input) to speed up sequential decoding.</p></li> <li><p><strong>hidden_states</strong> (<code>tuple(torch.Tensor)</code>, <em>optional</em>, returned when <code>output_hidden_states=True</code> is passed or when <code>config.output_hidden_states=True</code>) — Tuple of <code>torch.Tensor</code> (one for the output of the embeddings, if the model has an embedding layer, +
one for the output of each layer) of shape <code>(batch_size, sequence_length, hidden_size)</code>.</p> <p>Hidden-states of the model at the output of each layer plus the optional initial embedding outputs.</p></li> <li><p><strong>attentions</strong> (<code>tuple(torch.Tensor)</code>, <em>optional</em>, returned when <code>output_attentions=True</code> is passed or when <code>config.output_attentions=True</code>) — Tuple of <code>torch.Tensor</code> (one for each layer) of shape <code>(batch_size, num_heads, sequence_length, sequence_length)</code>.</p> <p>Attentions weights after the attention softmax, used to compute the weighted average in the self-attention
heads.</p></li></ul></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>This method is used to get the audio embeddings (that replace placeholder audio tokens in the input sequence) and the acoustic features (used as diffusion target) from the input audio waveform.</p> <ul><li><p><strong>last_hidden_state</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length, hidden_size)</code>) — Sequence of hidden-states at the output of the last layer of the model.</p></li> <li><p><strong>pooler_output</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, hidden_size)</code>) — Last layer hidden-state of the first token of the sequence (classification token) after further processing
through the layers used for the auxiliary pretraining task. E.g. for BERT-family of models, this returns
the classification token after processing through a linear layer and a tanh activation function. The linear
layer weights are trained from the next sentence prediction (classification) objective during pretraining.</p></li> <li><p><strong>hidden_states</strong> (<code>tuple(torch.Tensor)</code>, <em>optional</em>, returned when <code>output_hidden_states=True</code> is passed or when <code>config.output_hidden_states=True</code>) — Tuple of <code>torch.Tensor</code> (one for the output of the embeddings, if the model has an embedding layer, +
one for the output of each layer) of shape <code>(batch_size, sequence_length, hidden_size)</code>.</p> <p>Hidden-states of the model at the output of each layer plus the optional initial embedding outputs.</p></li> <li><p><strong>attentions</strong> (<code>tuple(torch.Tensor)</code>, <em>optional</em>, returned when <code>output_attentions=True</code> is passed or when <code>config.output_attentions=True</code>) — Tuple of <code>torch.Tensor</code> (one for each layer) of shape <code>(batch_size, num_heads, sequence_length, sequence_length)</code>.</p> <p>Attentions weights after the attention softmax, used to compute the weighted average in the self-attention
heads.</p></li></ul></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Obtains multimodal placeholder mask from <code>input_ids</code> or <code>inputs_embeds</code>, and checks that the placeholder token count is
equal to the length of multimodal features. If the lengths are different, an error is raised.</p></div></div> <!> <p></p>`,1);function Ne(Me,pe){ve(pe,!1),Ve(()=>{new URLSearchParams(window.location.search).get("fw")}),fe();var j=We();be("y9qxs6",s=>{var r=Ae();_e(r,"content",Be),c(s,r)});var g=e(re(j),4);Ie(g,{containerStyle:"float: inline-end; margin-inline-start: 10px; display: inline-flex; position: relative; z-index: 10;"});var f=e(g,2);o(f,{title:"VibeVoice",local:"vibevoice",headingTag:"h1"});var b=e(f,4);o(b,{title:"Overview",local:"overview",headingTag:"h2"});var I=e(b,10);o(I,{title:"Architecture",local:"architecture",headingTag:"h2"});var C=e(I,10);o(C,{title:"Key Features",local:"key-features",headingTag:"h2"});var _=e(C,4);o(_,{title:"Usage",local:"usage",headingTag:"h2"});var v=e(_,2);o(v,{title:"Setup",local:"setup",headingTag:"h3"});var V=e(v,4);n(V,{code:"cGlwJTIwaW5zdGFsbCUyMGRpZmZ1c2VycyUwQXBpcCUyMGluc3RhbGwlMjBzb3VuZGZpbGUlMjAlMjAlMjAlMjMlMjBmb3IlMjBzYXZpbmclMjBhdWRpbw==",highlighted:`pip <span class="hljs-keyword">install </span><span class="hljs-keyword">diffusers
</span>pip <span class="hljs-keyword">install </span>soundfile   <span class="hljs-comment"># for saving audio</span>`,lang:"",wrap:!1});var Z=e(V,2);o(Z,{title:"Loading the model",local:"loading-the-model",headingTag:"h3"});var B=e(Z,2);n(B,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Qcm9jZXNzb3IlMkMlMjBBdXRvTW9kZWxGb3JUZXh0VG9XYXZlZm9ybSUwQSUwQW1vZGVsX2lkJTIwJTNEJTIwJTIydmliZXZvaWNlJTJGVmliZVZvaWNlLTEuNUItaGYlMjIlMjAlMjAlMjMlMjAlMjJ2aWJldm9pY2UlMkZWaWJlVm9pY2UtN0ItaGYlMjIlMEFwcm9jZXNzb3IlMjAlM0QlMjBBdXRvUHJvY2Vzc29yLmZyb21fcHJldHJhaW5lZChtb2RlbF9pZCklMEFtb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvclRleHRUb1dhdmVmb3JtLmZyb21fcHJldHJhaW5lZChtb2RlbF9pZCk=",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoProcessor, AutoModelForTextToWaveform

model_id = <span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>  <span class="hljs-comment"># &quot;vibevoice/VibeVoice-7B-hf&quot;</span>
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForTextToWaveform.from_pretrained(model_id)`,lang:"python",wrap:!1});var A=e(B,2);o(A,{title:"Text-to-speech (TTS)",local:"text-to-speech-tts",headingTag:"h3"});var G=e(A,2);n(G,{code:"aW1wb3J0JTIwb3MlMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwQXV0b1Byb2Nlc3NvciUyQyUyMEF1dG9Nb2RlbEZvclRleHRUb1dhdmVmb3JtJTBBJTBBbW9kZWxfaWQlMjAlM0QlMjAlMjJ2aWJldm9pY2UlMkZWaWJlVm9pY2UtMS41Qi1oZiUyMiUyMCUyMCUyMCUyMyUyMCUyMnZpYmV2b2ljZSUyRlZpYmVWb2ljZS03Qi1oZiUyMiUwQXRleHQlMjAlM0QlMjAlMjJIZWxsbyUyQyUyMG5pY2UlMjB0byUyMG1lZXQlMjB5b3UuJTIwSG93JTIwYXJlJTIweW91JTNGJTIyJTBBJTBBJTIzJTIwTG9hZCUyMG1vZGVsJTBBcHJvY2Vzc29yJTIwJTNEJTIwQXV0b1Byb2Nlc3Nvci5mcm9tX3ByZXRyYWluZWQobW9kZWxfaWQpJTBBbW9kZWwlMjAlM0QlMjBBdXRvTW9kZWxGb3JUZXh0VG9XYXZlZm9ybS5mcm9tX3ByZXRyYWluZWQobW9kZWxfaWQlMkMlMjBkZXZpY2VfbWFwJTNEJTIyYXV0byUyMiklMEElMEElMjMlMjBQcmVwYXJlJTIwaW5wdXQlMEFjb252ZXJzYXRpb24lMjAlM0QlMjAlNUIlN0IlMjJyb2xlJTIyJTNBJTIwJTIyMCUyMiUyQyUyMCUyMmNvbnRlbnQlMjIlM0ElMjAlNUIlN0IlMjJ0eXBlJTIyJTNBJTIwJTIydGV4dCUyMiUyQyUyMCUyMnRleHQlMjIlM0ElMjB0ZXh0JTdEJTVEJTdEJTVEJTBBaW5wdXRzJTIwJTNEJTIwcHJvY2Vzc29yLmFwcGx5X2NoYXRfdGVtcGxhdGUoJTBBJTIwJTIwJTIwJTIwY29udmVyc2F0aW9uJTJDJTIwcmV0dXJuX2RpY3QlM0RUcnVlJTJDJTIwdG9rZW5pemUlM0RUcnVlJTJDJTIwYWRkX2dlbmVyYXRpb25fcHJvbXB0JTNEVHJ1ZSUyQyUwQSkudG8obW9kZWwuZGV2aWNlJTJDJTIwbW9kZWwuZHR5cGUpJTBBJTBBJTIzJTIwR2VuZXJhdGUhJTBBYXVkaW8lMjAlM0QlMjBtb2RlbC5nZW5lcmF0ZSgqKmlucHV0cyklMEElMEElMjMlMjBTYXZlJTIwdG8lMjBmaWxlJTBBZmlsZV9uYW1lJTIwJTNEJTIwZiUyMiU3Qm9zLnBhdGguYmFzZW5hbWUobW9kZWxfaWQpJTdEX3R0cy53YXYlMjIlMEFwcm9jZXNzb3Iuc2F2ZV9hdWRpbyhhdWRpbyUyQyUyMGZpbGVfbmFtZSklMEFwcmludChmJTIyU2F2ZWQlMjBvdXRwdXQlMjB0byUyMCU3QmZpbGVfbmFtZSU3RCUyMik=",highlighted:`<span class="hljs-keyword">import</span> os
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoProcessor, AutoModelForTextToWaveform

model_id = <span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>   <span class="hljs-comment"># &quot;vibevoice/VibeVoice-7B-hf&quot;</span>
text = <span class="hljs-string">&quot;Hello, nice to meet you. How are you?&quot;</span>

<span class="hljs-comment"># Load model</span>
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForTextToWaveform.from_pretrained(model_id, device_map=<span class="hljs-string">&quot;auto&quot;</span>)

<span class="hljs-comment"># Prepare input</span>
conversation = [{<span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>: [{<span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: text}]}]
inputs = processor.apply_chat_template(
    conversation, return_dict=<span class="hljs-literal">True</span>, tokenize=<span class="hljs-literal">True</span>, add_generation_prompt=<span class="hljs-literal">True</span>,
).to(model.device, model.dtype)

<span class="hljs-comment"># Generate!</span>
audio = model.generate(**inputs)

<span class="hljs-comment"># Save to file</span>
file_name = <span class="hljs-string">f&quot;<span class="hljs-subst">{os.path.basename(model_id)}</span>_tts.wav&quot;</span>
processor.save_audio(audio, file_name)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Saved output to <span class="hljs-subst">{file_name}</span>&quot;</span>)`,lang:"python",wrap:!1});var k=e(G,2);o(k,{title:"TTS voice cloning",local:"tts-voice-cloning",headingTag:"h3"});var W=e(k,4);n(W,{code:"aW1wb3J0JTIwb3MlMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwQXV0b1Byb2Nlc3NvciUyQyUyMEF1dG9Nb2RlbEZvclRleHRUb1dhdmVmb3JtJTJDJTIwc2V0X3NlZWQlMEElMEFtb2RlbF9pZCUyMCUzRCUyMCUyMnZpYmV2b2ljZSUyRlZpYmVWb2ljZS0xLjVCLWhmJTIyJTIwJTIwJTIwJTIzJTIwJTIydmliZXZvaWNlJTJGVmliZVZvaWNlLTdCLWhmJTIyJTBBdGV4dCUyMCUzRCUyMCUyMkhlbGxvJTJDJTIwbmljZSUyMHRvJTIwbWVldCUyMHlvdS4lMjBIb3clMjBhcmUlMjB5b3UlM0YlMjIlMEFzZXRfc2VlZCg0MiklMjAlMjAlMjMlMjBmb3IlMjBkZXRlcm1pbmlzdGljJTIwcmVzdWx0cyUwQSUwQSUyMyUyMExvYWQlMjBtb2RlbCUwQXByb2Nlc3NvciUyMCUzRCUyMEF1dG9Qcm9jZXNzb3IuZnJvbV9wcmV0cmFpbmVkKG1vZGVsX2lkKSUwQW1vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yVGV4dFRvV2F2ZWZvcm0uZnJvbV9wcmV0cmFpbmVkKG1vZGVsX2lkJTJDJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIpJTBBc2FtcGxpbmdfcmF0ZSUyMCUzRCUyMHByb2Nlc3Nvci5mZWF0dXJlX2V4dHJhY3Rvci5zYW1wbGluZ19yYXRlJTBBJTBBJTIzJTIwUHJlcGFyZSUyMGlucHV0JTBBY29udmVyc2F0aW9uJTIwJTNEJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIycm9sZSUyMiUzQSUyMCUyMjAlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJjb250ZW50JTIyJTNBJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTIydHlwZSUyMiUzQSUyMCUyMnRleHQlMjIlMkMlMjAlMjJ0ZXh0JTIyJTNBJTIwdGV4dCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJhdWRpbyUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnVybCUyMiUzQSUyMCUyMmh0dHBzJTNBJTJGJTJGaHVnZ2luZ2ZhY2UuY28lMkZkYXRhc2V0cyUyRmJlenphbSUyRnZpYmV2b2ljZV9zYW1wbGVzJTJGcmVzb2x2ZSUyRm1haW4lMkZ2b2ljZXMlMkZlbi1BbGljZV93b21hbi53YXYlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlNUQlMkMlMEElMjAlMjAlMjAlMjAlN0QlMEElNUQlMEFpbnB1dHMlMjAlM0QlMjBwcm9jZXNzb3IuYXBwbHlfY2hhdF90ZW1wbGF0ZSglMEElMjAlMjAlMjAlMjBjb252ZXJzYXRpb24lMkMlMjByZXR1cm5fZGljdCUzRFRydWUlMkMlMjB0b2tlbml6ZSUzRFRydWUlMkMlMjBhZGRfZ2VuZXJhdGlvbl9wcm9tcHQlM0RUcnVlJTJDJTBBKS50byhtb2RlbC5kZXZpY2UlMkMlMjBtb2RlbC5kdHlwZSklMEElMEElMjMlMjBHZW5lcmF0ZSElMEFhdWRpbyUyMCUzRCUyMG1vZGVsLmdlbmVyYXRlKCoqaW5wdXRzKSUwQSUwQSUyMyUyMFNhdmUlMjB0byUyMGZpbGUlMEFmbiUyMCUzRCUyMGYlMjIlN0Jvcy5wYXRoLmJhc2VuYW1lKG1vZGVsX2lkKSU3RF90dHNfY2xvbmUud2F2JTIyJTBBcHJvY2Vzc29yLnNhdmVfYXVkaW8oYXVkaW8lMkMlMjBmbiklMEFwcmludChmJTIyU2F2ZWQlMjBvdXRwdXQlMjB0byUyMCU3QmZuJTdEJTIyKQ==",highlighted:`<span class="hljs-keyword">import</span> os
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoProcessor, AutoModelForTextToWaveform, set_seed

model_id = <span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>   <span class="hljs-comment"># &quot;vibevoice/VibeVoice-7B-hf&quot;</span>
text = <span class="hljs-string">&quot;Hello, nice to meet you. How are you?&quot;</span>
set_seed(<span class="hljs-number">42</span>)  <span class="hljs-comment"># for deterministic results</span>

<span class="hljs-comment"># Load model</span>
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForTextToWaveform.from_pretrained(model_id, device_map=<span class="hljs-string">&quot;auto&quot;</span>)
sampling_rate = processor.feature_extractor.sampling_rate

<span class="hljs-comment"># Prepare input</span>
conversation = [
    {
        <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: [
            {<span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: text},
            {
                <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>,
                <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Alice_woman.wav&quot;</span>,
            },
        ],
    }
]
inputs = processor.apply_chat_template(
    conversation, return_dict=<span class="hljs-literal">True</span>, tokenize=<span class="hljs-literal">True</span>, add_generation_prompt=<span class="hljs-literal">True</span>,
).to(model.device, model.dtype)

<span class="hljs-comment"># Generate!</span>
audio = model.generate(**inputs)

<span class="hljs-comment"># Save to file</span>
fn = <span class="hljs-string">f&quot;<span class="hljs-subst">{os.path.basename(model_id)}</span>_tts_clone.wav&quot;</span>
processor.save_audio(audio, fn)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Saved output to <span class="hljs-subst">{fn}</span>&quot;</span>)`,lang:"python",wrap:!1});var q=e(W,2);o(q,{title:"Generating a podcast from a script",local:"generating-a-podcast-from-a-script",headingTag:"h3"});var X=e(q,6);n(X,{code:"aW1wb3J0JTIwb3MlMEFpbXBvcnQlMjB0aW1lJTBBZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Qcm9jZXNzb3IlMkMlMjBBdXRvTW9kZWxGb3JUZXh0VG9XYXZlZm9ybSUwQSUwQW1vZGVsX2lkJTIwJTNEJTIwJTIydmliZXZvaWNlJTJGVmliZVZvaWNlLTEuNUItaGYlMjIlMjAlMjAlMjAlMjMlMjAlMjJ2aWJldm9pY2UlMkZWaWJlVm9pY2UtN0ItaGYlMjIlMEFtYXhfbmV3X3Rva2VucyUyMCUzRCUyMDQwMCUyMCUyMCUyMyUyMCU2ME5vbmUlNjAlMjB0byUyMGVuc3VyZSUyMGZ1bGwlMjBnZW5lcmF0aW9uJTBBJTBBJTIzJTIwY3JlYXRlJTIwY29udmVyc2F0aW9uJTIwd2l0aCUyMGFuJTIwYXVkaW8lMjBmb3IlMjB0aGUlMjBmaXJzdCUyMHRpbWUlMjBhJTIwc3BlYWtlciUyMGFwcGVhcnMlMjB0byUyMGNsb25lJTIwdGhhdCUyMHBhcnRpY3VsYXIlMjB2b2ljZSUwQWNvbnZlcnNhdGlvbiUyMCUzRCUyMCU1QiUwQSUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnJvbGUlMjIlM0ElMjAlMjIwJTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyY29udGVudCUyMiUzQSUyMCU1QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJ0ZXh0JTIyJTJDJTIwJTIydGV4dCUyMiUzQSUyMCUyMkhlbGxvJTIwZXZlcnlvbmUlMkMlMjBhbmQlMjB3ZWxjb21lJTIwdG8lMjB0aGUlMjBWaWJlVm9pY2UlMjBwb2RjYXN0LiUyMEknbSUyMHlvdXIlMjBob3N0JTJDJTIwTGluZGElMkMlMjBhbmQlMjB0b2RheSUyMHdlJ3JlJTIwZ2V0dGluZyUyMGludG8lMjBvbmUlMjBvZiUyMHRoZSUyMGJpZ2dlc3QlMjBkZWJhdGVzJTIwaW4lMjBhbGwlMjBvZiUyMHNwb3J0cyUzQSUyMHdobydzJTIwdGhlJTIwZ3JlYXRlc3QlMjBiYXNrZXRiYWxsJTIwcGxheWVyJTIwb2YlMjBhbGwlMjB0aW1lJTNGJTIwSSdtJTIwc28lMjBleGNpdGVkJTIwdG8lMjBoYXZlJTIwVGhvbWFzJTIwaGVyZSUyMHRvJTIwdGFsayUyMGFib3V0JTIwaXQlMjB3aXRoJTIwbWUuJTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIydHlwZSUyMiUzQSUyMCUyMmF1ZGlvJTIyJTJDJTIwJTIydXJsJTIyJTNBJTIwJTIyaHR0cHMlM0ElMkYlMkZodWdnaW5nZmFjZS5jbyUyRmRhdGFzZXRzJTJGYmV6emFtJTJGdmliZXZvaWNlX3NhbXBsZXMlMkZyZXNvbHZlJTJGbWFpbiUyRnZvaWNlcyUyRmVuLUFsaWNlX3dvbWFuLndhdiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnJvbGUlMjIlM0ElMjAlMjIxJTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyY29udGVudCUyMiUzQSUyMCU1QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJ0ZXh0JTIyJTJDJTIwJTIydGV4dCUyMiUzQSUyMCUyMlRoYW5rcyUyMHNvJTIwbXVjaCUyMGZvciUyMGhhdmluZyUyMG1lJTJDJTIwTGluZGEuJTIwWW91J3JlJTIwYWJzb2x1dGVseSUyMHJpZ2h0JUUyJTgwJTk0dGhpcyUyMHF1ZXN0aW9uJTIwYWx3YXlzJTIwYnJpbmdzJTIwb3V0JTIwc29tZSUyMHNlcmlvdXNseSUyMHN0cm9uZyUyMGZlZWxpbmdzLiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJhdWRpbyUyMiUyQyUyMCUyMnVybCUyMiUzQSUyMCUyMmh0dHBzJTNBJTJGJTJGaHVnZ2luZ2ZhY2UuY28lMkZkYXRhc2V0cyUyRmJlenphbSUyRnZpYmV2b2ljZV9zYW1wbGVzJTJGcmVzb2x2ZSUyRm1haW4lMkZ2b2ljZXMlMkZlbi1GcmFua19tYW4ud2F2JTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTVEJTJDJTBBJTIwJTIwJTIwJTIwJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIycm9sZSUyMiUzQSUyMCUyMjAlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJjb250ZW50JTIyJTNBJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIydHlwZSUyMiUzQSUyMCUyMnRleHQlMjIlMkMlMjAlMjJ0ZXh0JTIyJTNBJTIwJTIyT2theSUyQyUyMHNvJTIwbGV0J3MlMjBnZXQlMjByaWdodCUyMGludG8lMjBpdC4lMjBGb3IlMjBtZSUyQyUyMGl0JTIwaGFzJTIwdG8lMjBiZSUyME1pY2hhZWwlMjBKb3JkYW4uJTIwU2l4JTIwdHJpcHMlMjB0byUyMHRoZSUyMEZpbmFscyUyQyUyMHNpeCUyMGNoYW1waW9uc2hpcHMuJTIwVGhhdCUyMGtpbmQlMjBvZiUyMHBlcmZlY3Rpb24lMjBpcyUyMGp1c3QlMjBpbmNyZWRpYmxlLiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnJvbGUlMjIlM0ElMjAlMjIxJTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyY29udGVudCUyMiUzQSUyMCU1QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJ0ZXh0JTIyJTJDJTIwJTIydGV4dCUyMiUzQSUyMCUyMk9oJTIwbWFuJTJDJTIwdGhlJTIwZmlyc3QlMjB0aGluZyUyMHRoYXQlMjBhbHdheXMlMjBwb3BzJTIwaW50byUyMG15JTIwaGVhZCUyMGlzJTIwdGhhdCUyMHNob3QlMjBhZ2FpbnN0JTIwdGhlJTIwQ2xldmVsYW5kJTIwQ2F2YWxpZXJzJTIwYmFjayUyMGluJTIwJzg5LiUyMEpvcmRhbiUyMGp1c3QlMjByaXNlcyUyQyUyMGhhbmdzJTIwaW4lMjB0aGUlMjBhaXIlMjBmb3JldmVyJTJDJTIwYW5kJTIwanVzdCUyMHNpbmtzJTIwaXQlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlNUQlMkMlMEElMjAlMjAlMjAlMjAlN0QlMkMlMEElNUQlMEElMEElMjMlMjBMb2FkJTIwbW9kZWwlMEFwcm9jZXNzb3IlMjAlM0QlMjBBdXRvUHJvY2Vzc29yLmZyb21fcHJldHJhaW5lZChtb2RlbF9pZCklMEFtb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvclRleHRUb1dhdmVmb3JtLmZyb21fcHJldHJhaW5lZChtb2RlbF9pZCUyQyUyMGRldmljZV9tYXAlM0QlMjJhdXRvJTIyKSUwQSUwQSUyMyUyMHByZXBhcmUlMjBpbnB1dHMlMEFpbnB1dHMlMjAlM0QlMjBwcm9jZXNzb3IuYXBwbHlfY2hhdF90ZW1wbGF0ZSglMEElMjAlMjAlMjAlMjBjb252ZXJzYXRpb24lMkMlMjByZXR1cm5fZGljdCUzRFRydWUlMkMlMjB0b2tlbml6ZSUzRFRydWUlMkMlMjBhZGRfZ2VuZXJhdGlvbl9wcm9tcHQlM0RUcnVlJTJDJTBBKS50byhtb2RlbC5kZXZpY2UlMkMlMjBtb2RlbC5kdHlwZSklMEElMEElMjMlMjBHZW5lcmF0ZSUyMGF1ZGlvJTIwd2l0aCUyMGElMjBwcm9ncmVzcyUyMGJhciUyMHRvJTIwdHJhY2slMjBnZW5lcmF0aW9uJTBBbW9kZWwuZ2VuZXJhdGlvbl9jb25maWcubWF4X25ld190b2tlbnMlMjAlM0QlMjBtYXhfbmV3X3Rva2VucyUwQXN0YXJ0X3RpbWUlMjAlM0QlMjB0aW1lLnRpbWUoKSUwQWF1ZGlvJTIwJTNEJTIwbW9kZWwuZ2VuZXJhdGUoKippbnB1dHMlMkMlMjBtb25pdG9yX3Byb2dyZXNzJTNEVHJ1ZSklMEFnZW5lcmF0aW9uX3RpbWUlMjAlM0QlMjB0aW1lLnRpbWUoKSUyMC0lMjBzdGFydF90aW1lJTBBcHJpbnQoZiUyMkdlbmVyYXRpb24lMjB0aW1lJTNBJTIwJTdCZ2VuZXJhdGlvbl90aW1lJTNBLjJmJTdEJTIwc2Vjb25kcyUyMiklMEElMEElMjMlMjBTYXZlJTIwYXVkaW8lMEFmbiUyMCUzRCUyMGYlMjIlN0Jvcy5wYXRoLmJhc2VuYW1lKG1vZGVsX2lkKSU3RF9zY3JpcHQud2F2JTIyJTBBcHJvY2Vzc29yLnNhdmVfYXVkaW8oYXVkaW8lMkMlMjBmbiklMEFwcmludChmJTIyU2F2ZWQlMjBvdXRwdXQlMjB0byUyMCU3QmZuJTdEJTIyKQ==",highlighted:`<span class="hljs-keyword">import</span> os
<span class="hljs-keyword">import</span> time
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoProcessor, AutoModelForTextToWaveform

model_id = <span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>   <span class="hljs-comment"># &quot;vibevoice/VibeVoice-7B-hf&quot;</span>
max_new_tokens = <span class="hljs-number">400</span>  <span class="hljs-comment"># \`None\` to ensure full generation</span>

<span class="hljs-comment"># create conversation with an audio for the first time a speaker appears to clone that particular voice</span>
conversation = [
    {
        <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: [
            {
                <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Hello everyone, and welcome to the VibeVoice podcast. I&#x27;m your host, Linda, and today we&#x27;re getting into one of the biggest debates in all of sports: who&#x27;s the greatest basketball player of all time? I&#x27;m so excited to have Thomas here to talk about it with me.&quot;</span>,
            },
            {
                <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Alice_woman.wav&quot;</span>,
            },
        ],
    },
    {
        <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;1&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: [
            {
                <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Thanks so much for having me, Linda. You&#x27;re absolutely right—this question always brings out some seriously strong feelings.&quot;</span>,
            },
            {
                <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Frank_man.wav&quot;</span>,
            },
        ],
    },
    {
        <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: [
            {
                <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Okay, so let&#x27;s get right into it. For me, it has to be Michael Jordan. Six trips to the Finals, six championships. That kind of perfection is just incredible.&quot;</span>,
            },
        ],
    },
    {
        <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;1&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: [
            {
                <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Oh man, the first thing that always pops into my head is that shot against the Cleveland Cavaliers back in &#x27;89. Jordan just rises, hangs in the air forever, and just sinks it&quot;</span>,
            },
        ],
    },
]

<span class="hljs-comment"># Load model</span>
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForTextToWaveform.from_pretrained(model_id, device_map=<span class="hljs-string">&quot;auto&quot;</span>)

<span class="hljs-comment"># prepare inputs</span>
inputs = processor.apply_chat_template(
    conversation, return_dict=<span class="hljs-literal">True</span>, tokenize=<span class="hljs-literal">True</span>, add_generation_prompt=<span class="hljs-literal">True</span>,
).to(model.device, model.dtype)

<span class="hljs-comment"># Generate audio with a progress bar to track generation</span>
model.generation_config.max_new_tokens = max_new_tokens
start_time = time.time()
audio = model.generate(**inputs, monitor_progress=<span class="hljs-literal">True</span>)
generation_time = time.time() - start_time
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Generation time: <span class="hljs-subst">{generation_time:<span class="hljs-number">.2</span>f}</span> seconds&quot;</span>)

<span class="hljs-comment"># Save audio</span>
fn = <span class="hljs-string">f&quot;<span class="hljs-subst">{os.path.basename(model_id)}</span>_script.wav&quot;</span>
processor.save_audio(audio, fn)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Saved output to <span class="hljs-subst">{fn}</span>&quot;</span>)`,lang:"python",wrap:!1});var Q=e(X,2);o(Q,{title:"Batched inference",local:"batched-inference",headingTag:"h3"});var R=e(Q,4);n(R,{code:"aW1wb3J0JTIwb3MlMEFpbXBvcnQlMjB0aW1lJTBBZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Qcm9jZXNzb3IlMkMlMjBBdXRvTW9kZWxGb3JUZXh0VG9XYXZlZm9ybSUwQSUwQW1vZGVsX2lkJTIwJTNEJTIwJTIydmliZXZvaWNlJTJGVmliZVZvaWNlLTEuNUItaGYlMjIlMjAlMjAlMjAlMjMlMjAlMjJ2aWJldm9pY2UlMkZWaWJlVm9pY2UtN0ItaGYlMjIlMEFtYXhfbmV3X3Rva2VucyUyMCUzRCUyMDQwMCUyMCUyMCUyMyUyMCU2ME5vbmUlNjAlMjB0byUyMGVuc3VyZSUyMGZ1bGwlMjBnZW5lcmF0aW9uJTBBJTBBY29udmVyc2F0aW9uJTIwJTNEJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIycm9sZSUyMiUzQSUyMCUyMjAlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJjb250ZW50JTIyJTNBJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIydHlwZSUyMiUzQSUyMCUyMnRleHQlMjIlMkMlMjAlMjJ0ZXh0JTIyJTNBJTIwJTIySGVsbG8lMjBldmVyeW9uZSUyQyUyMGFuZCUyMHdlbGNvbWUlMjB0byUyMHRoZSUyMFZpYmVWb2ljZSUyMHBvZGNhc3QuJTIwSSdtJTIweW91ciUyMGhvc3QlMkMlMjBMaW5kYSUyQyUyMGFuZCUyMHRvZGF5JTIwd2UncmUlMjBnZXR0aW5nJTIwaW50byUyMG9uZSUyMG9mJTIwdGhlJTIwYmlnZ2VzdCUyMGRlYmF0ZXMlMjBpbiUyMGFsbCUyMG9mJTIwc3BvcnRzJTNBJTIwd2hvJ3MlMjB0aGUlMjBncmVhdGVzdCUyMGJhc2tldGJhbGwlMjBwbGF5ZXIlMjBvZiUyMGFsbCUyMHRpbWUlM0YlMjBJJ20lMjBzbyUyMGV4Y2l0ZWQlMjB0byUyMGhhdmUlMjBUaG9tYXMlMjBoZXJlJTIwdG8lMjB0YWxrJTIwYWJvdXQlMjBpdCUyMHdpdGglMjBtZS4lMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0IlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJ0eXBlJTIyJTNBJTIwJTIyYXVkaW8lMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJ1cmwlMjIlM0ElMjAlMjJodHRwcyUzQSUyRiUyRmh1Z2dpbmdmYWNlLmNvJTJGZGF0YXNldHMlMkZiZXp6YW0lMkZ2aWJldm9pY2Vfc2FtcGxlcyUyRnJlc29sdmUlMkZtYWluJTJGdm9pY2VzJTJGZW4tQWxpY2Vfd29tYW4ud2F2JTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTVEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIycm9sZSUyMiUzQSUyMCUyMjElMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJjb250ZW50JTIyJTNBJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIydHlwZSUyMiUzQSUyMCUyMnRleHQlMjIlMkMlMjAlMjJ0ZXh0JTIyJTNBJTIwJTIyVGhhbmtzJTIwc28lMjBtdWNoJTIwZm9yJTIwaGF2aW5nJTIwbWUlMkMlMjBMaW5kYS4lMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0IlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJ0eXBlJTIyJTNBJTIwJTIyYXVkaW8lMjIlMkMlMjAlMjJ1cmwlMjIlM0ElMjAlMjJodHRwcyUzQSUyRiUyRmh1Z2dpbmdmYWNlLmNvJTJGZGF0YXNldHMlMkZiZXp6YW0lMkZ2aWJldm9pY2Vfc2FtcGxlcyUyRnJlc29sdmUlMkZtYWluJTJGdm9pY2VzJTJGZW4tRnJhbmtfbWFuLndhdiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMCU1QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnJvbGUlMjIlM0ElMjAlMjIwJTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyY29udGVudCUyMiUzQSUyMCU1QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJ0ZXh0JTIyJTJDJTIwJTIydGV4dCUyMiUzQSUyMCUyMkhlbGxvJTIwYW5kJTIwd2VsY29tZSUyMHRvJTIwUGxhbmV0JTIwaW4lMjBQZXJpbC4lMjBJJ20lMjB5b3VyJTIwaG9zdCUyQyUyMEFsaWNlLiUyMFdlJ3JlJTIwaGVyZSUyMHRvZGF5JTIwdG8lMjBkaXNjdXNzJTIwYSUyMHJlYWxseSUyMHNvYmVyaW5nJTIwbmV3JTIwcmVwb3J0JTIwdGhhdCUyMGxvb2tzJTIwYmFjayUyMGF0JTIwdGhlJTIwbGFzdCUyMHRlbiUyMHllYXJzJTIwb2YlMjBjbGltYXRlJTIwY2hhbmdlLiUyMEknbSUyMGpvaW5lZCUyMGJ5JTIwb3VyJTIwZXhwZXJ0JTIwcGFuZWwuJTIwV2VsY29tZSUyMENhcnRlciUyQyUyMEZyYW5rJTJDJTIwYW5kJTIwTWF5YS4lMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0IlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJ0eXBlJTIyJTNBJTIwJTIyYXVkaW8lMjIlMkMlMjAlMjJ1cmwlMjIlM0ElMjAlMjJodHRwcyUzQSUyRiUyRmh1Z2dpbmdmYWNlLmNvJTJGZGF0YXNldHMlMkZiZXp6YW0lMkZ2aWJldm9pY2Vfc2FtcGxlcyUyRnJlc29sdmUlMkZtYWluJTJGdm9pY2VzJTJGZW4tQWxpY2Vfd29tYW4ud2F2JTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTVEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIycm9sZSUyMiUzQSUyMCUyMjElMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJjb250ZW50JTIyJTNBJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTIydHlwZSUyMiUzQSUyMCUyMnRleHQlMjIlMkMlMjAlMjJ0ZXh0JTIyJTNBJTIwJTIySGklMjBBbGljZSUyQyUyMGl0J3MlMjBncmVhdCUyMHRvJTIwYmUlMjBoZXJlLiUyMEknbSUyMENhcnRlci4lMjIlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0IlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJ0eXBlJTIyJTNBJTIwJTIyYXVkaW8lMjIlMkMlMjAlMjJ1cmwlMjIlM0ElMjAlMjJodHRwcyUzQSUyRiUyRmh1Z2dpbmdmYWNlLmNvJTJGZGF0YXNldHMlMkZiZXp6YW0lMkZ2aWJldm9pY2Vfc2FtcGxlcyUyRnJlc29sdmUlMkZtYWluJTJGdm9pY2VzJTJGZW4tQ2FydGVyX21hbi53YXYlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlNUQlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0IlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJyb2xlJTIyJTNBJTIwJTIyMiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMmNvbnRlbnQlMjIlM0ElMjAlNUIlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0IlMjJ0eXBlJTIyJTNBJTIwJTIydGV4dCUyMiUyQyUyMCUyMnRleHQlMjIlM0ElMjAlMjJIZWxsbyUyQyUyMHVoJTJDJTIwSSdtJTIwRnJhbmsuJTIwR29vZCUyMHRvJTIwYmUlMjBvbi4lMjIlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0IlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJ0eXBlJTIyJTNBJTIwJTIyYXVkaW8lMjIlMkMlMjAlMjJ1cmwlMjIlM0ElMjAlMjJodHRwcyUzQSUyRiUyRmh1Z2dpbmdmYWNlLmNvJTJGZGF0YXNldHMlMkZiZXp6YW0lMkZ2aWJldm9pY2Vfc2FtcGxlcyUyRnJlc29sdmUlMkZtYWluJTJGdm9pY2VzJTJGZW4tRnJhbmtfbWFuLndhdiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnJvbGUlMjIlM0ElMjAlMjIzJTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyY29udGVudCUyMiUzQSUyMCU1QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUyMnR5cGUlMjIlM0ElMjAlMjJ0ZXh0JTIyJTJDJTIwJTIydGV4dCUyMiUzQSUyMCUyMkFuZCUyMEknbSUyME1heWEuJTIwVGhhbmtzJTIwZm9yJTIwaGF2aW5nJTIwbWUuJTIyJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIydHlwZSUyMiUzQSUyMCUyMmF1ZGlvJTIyJTJDJTIwJTIydXJsJTIyJTNBJTIwJTIyaHR0cHMlM0ElMkYlMkZodWdnaW5nZmFjZS5jbyUyRmRhdGFzZXRzJTJGYmV6emFtJTJGdmliZXZvaWNlX3NhbXBsZXMlMkZyZXNvbHZlJTJGbWFpbiUyRnZvaWNlcyUyRmVuLU1heWFfd29tYW4ud2F2JTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTVEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdEJTJDJTBBJTIwJTIwJTIwJTIwJTVEJTJDJTBBJTVEJTBBJTBBJTIzJTIwTG9hZCUyMG1vZGVsJTBBcHJvY2Vzc29yJTIwJTNEJTIwQXV0b1Byb2Nlc3Nvci5mcm9tX3ByZXRyYWluZWQobW9kZWxfaWQpJTBBbW9kZWwlMjAlM0QlMjBBdXRvTW9kZWxGb3JUZXh0VG9XYXZlZm9ybS5mcm9tX3ByZXRyYWluZWQobW9kZWxfaWQlMkMlMjBkZXZpY2VfbWFwJTNEJTIyYXV0byUyMiklMEElMEElMjMlMjBwcmVwYXJlJTIwaW5wdXRzJTBBaW5wdXRzJTIwJTNEJTIwcHJvY2Vzc29yLmFwcGx5X2NoYXRfdGVtcGxhdGUoJTBBJTIwJTIwJTIwJTIwY29udmVyc2F0aW9uJTJDJTIwcmV0dXJuX2RpY3QlM0RUcnVlJTJDJTIwdG9rZW5pemUlM0RUcnVlJTJDJTIwYWRkX2dlbmVyYXRpb25fcHJvbXB0JTNEVHJ1ZSUyQyUwQSkudG8obW9kZWwuZGV2aWNlJTJDJTIwbW9kZWwuZHR5cGUpJTBBJTBBJTIzJTIwR2VuZXJhdGUlMjBhdWRpbyUyMHdpdGglMjBhJTIwcHJvZ3Jlc3MlMjBiYXIlMjB0byUyMHRyYWNrJTIwZ2VuZXJhdGlvbiUwQW1vZGVsLmdlbmVyYXRpb25fY29uZmlnLm1heF9uZXdfdG9rZW5zJTIwJTNEJTIwbWF4X25ld190b2tlbnMlMEFzdGFydF90aW1lJTIwJTNEJTIwdGltZS50aW1lKCklMEFhdWRpbyUyMCUzRCUyMG1vZGVsLmdlbmVyYXRlKCoqaW5wdXRzJTJDJTIwbW9uaXRvcl9wcm9ncmVzcyUzRFRydWUpJTBBZ2VuZXJhdGlvbl90aW1lJTIwJTNEJTIwdGltZS50aW1lKCklMjAtJTIwc3RhcnRfdGltZSUwQXByaW50KGYlMjJHZW5lcmF0aW9uJTIwdGltZSUzQSUyMCU3QmdlbmVyYXRpb25fdGltZSUzQS4yZiU3RCUyMHNlY29uZHMlMjIpJTBBJTBBJTIzJTIwU2F2ZSUyMGF1ZGlvJTBBb3V0cHV0X2RpciUyMCUzRCUyMGYlMjIlN0Jvcy5wYXRoLmJhc2VuYW1lKG1vZGVsX2lkKSU3RF9iYXRjaCUyMiUwQXByb2Nlc3Nvci5zYXZlX2F1ZGlvKGF1ZGlvJTJDJTIwb3V0cHV0X2RpciklMEFwcmludChmJTIyU2F2ZWQlMjBvdXRwdXQlMjB0byUyMCU3Qm91dHB1dF9kaXIlN0QlMjIp",highlighted:`<span class="hljs-keyword">import</span> os
<span class="hljs-keyword">import</span> time
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoProcessor, AutoModelForTextToWaveform

model_id = <span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>   <span class="hljs-comment"># &quot;vibevoice/VibeVoice-7B-hf&quot;</span>
max_new_tokens = <span class="hljs-number">400</span>  <span class="hljs-comment"># \`None\` to ensure full generation</span>

conversation = [
    [
        {
            <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>,
            <span class="hljs-string">&quot;content&quot;</span>: [
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Hello everyone, and welcome to the VibeVoice podcast. I&#x27;m your host, Linda, and today we&#x27;re getting into one of the biggest debates in all of sports: who&#x27;s the greatest basketball player of all time? I&#x27;m so excited to have Thomas here to talk about it with me.&quot;</span>,
                },
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>,
                    <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Alice_woman.wav&quot;</span>,
                },
            ],
        },
        {
            <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;1&quot;</span>,
            <span class="hljs-string">&quot;content&quot;</span>: [
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Thanks so much for having me, Linda.&quot;</span>,
                },
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Frank_man.wav&quot;</span>,
                },
            ],
        },
    ],
    [
        {
            <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>,
            <span class="hljs-string">&quot;content&quot;</span>: [
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Hello and welcome to Planet in Peril. I&#x27;m your host, Alice. We&#x27;re here today to discuss a really sobering new report that looks back at the last ten years of climate change. I&#x27;m joined by our expert panel. Welcome Carter, Frank, and Maya.&quot;</span>,
                },
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Alice_woman.wav&quot;</span>,
                },
            ],
        },
        {
            <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;1&quot;</span>,
            <span class="hljs-string">&quot;content&quot;</span>: [
                {<span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Hi Alice, it&#x27;s great to be here. I&#x27;m Carter.&quot;</span>},
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Carter_man.wav&quot;</span>,
                },
            ],
        },
        {
            <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;2&quot;</span>,
            <span class="hljs-string">&quot;content&quot;</span>: [
                {<span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Hello, uh, I&#x27;m Frank. Good to be on.&quot;</span>},
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Frank_man.wav&quot;</span>,
                },
            ],
        },
        {
            <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;3&quot;</span>,
            <span class="hljs-string">&quot;content&quot;</span>: [
                {<span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;And I&#x27;m Maya. Thanks for having me.&quot;</span>},
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Maya_woman.wav&quot;</span>,
                },
            ],
        },
    ],
]

<span class="hljs-comment"># Load model</span>
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForTextToWaveform.from_pretrained(model_id, device_map=<span class="hljs-string">&quot;auto&quot;</span>)

<span class="hljs-comment"># prepare inputs</span>
inputs = processor.apply_chat_template(
    conversation, return_dict=<span class="hljs-literal">True</span>, tokenize=<span class="hljs-literal">True</span>, add_generation_prompt=<span class="hljs-literal">True</span>,
).to(model.device, model.dtype)

<span class="hljs-comment"># Generate audio with a progress bar to track generation</span>
model.generation_config.max_new_tokens = max_new_tokens
start_time = time.time()
audio = model.generate(**inputs, monitor_progress=<span class="hljs-literal">True</span>)
generation_time = time.time() - start_time
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Generation time: <span class="hljs-subst">{generation_time:<span class="hljs-number">.2</span>f}</span> seconds&quot;</span>)

<span class="hljs-comment"># Save audio</span>
output_dir = <span class="hljs-string">f&quot;<span class="hljs-subst">{os.path.basename(model_id)}</span>_batch&quot;</span>
processor.save_audio(audio, output_dir)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Saved output to <span class="hljs-subst">{output_dir}</span>&quot;</span>)`,lang:"python",wrap:!1});var z=e(R,2);o(z,{title:"Pipeline usage",local:"pipeline-usage",headingTag:"h3"});var N=e(z,4);n(N,{code:"aW1wb3J0JTIwb3MlMEFpbXBvcnQlMjBzb3VuZGZpbGUlMjBhcyUyMHNmJTBBZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMHBpcGVsaW5lJTBBJTBBbW9kZWxfaWQlMjAlM0QlMjAlMjJ2aWJldm9pY2UlMkZWaWJlVm9pY2UtMS41Qi1oZiUyMiUyMCUyMCUyMCUyMyUyMCUyMnZpYmV2b2ljZSUyRlZpYmVWb2ljZS03Qi1oZiUyMiUwQXRleHQlMjAlM0QlMjAlMjJIZWxsbyUyQyUyMG5pY2UlMjB0byUyMG1lZXQlMjB5b3UuJTIwSG93JTIwYXJlJTIweW91JTNGJTIyJTBBcGlwZSUyMCUzRCUyMHBpcGVsaW5lKCUyMnRleHQtdG8tc3BlZWNoJTIyJTJDJTIwbW9kZWwlM0Rtb2RlbF9pZCklMEElMEElMjMlMjBHZW5lcmF0ZSElMEFjb252ZXJzYXRpb24lMjAlM0QlMjAlNUIlMEElMjAlMjAlMjAlMjAlN0IlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJyb2xlJTIyJTNBJTIwJTIyMCUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMmNvbnRlbnQlMjIlM0ElMjAlNUIlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0IlMjJ0eXBlJTIyJTNBJTIwJTIydGV4dCUyMiUyQyUyMCUyMnRleHQlMjIlM0ElMjB0ZXh0JTdEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIydHlwZSUyMiUzQSUyMCUyMmF1ZGlvJTIyJTJDJTIwJTIydXJsJTIyJTNBJTIwJTIyaHR0cHMlM0ElMkYlMkZodWdnaW5nZmFjZS5jbyUyRmRhdGFzZXRzJTJGYmV6emFtJTJGdmliZXZvaWNlX3NhbXBsZXMlMkZyZXNvbHZlJTJGbWFpbiUyRnZvaWNlcyUyRmVuLUFsaWNlX3dvbWFuLndhdiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMCU3RCUwQSU1RCUwQSUyMyUyMG9wdGlvbmFsJTIwa3dhcmdzJTIwZm9yJTIwZ2VuZXJhdGlvbiUwQWdlbmVyYXRlX2t3YXJncyUyMCUzRCUyMCU3QiUyMmd1aWRhbmNlX3NjYWxlJTIyJTNBJTIwMS4zJTJDJTIwJTIybnVtX2RpZmZ1c2lvbl9zdGVwcyUyMiUzQSUyMDEwJTdEJTBBb3V0cHV0JTIwJTNEJTIwcGlwZShjb252ZXJzYXRpb24lMkMlMjBnZW5lcmF0ZV9rd2FyZ3MlM0RnZW5lcmF0ZV9rd2FyZ3MpJTBBJTBBJTIzJTIwU2F2ZSUyMHRvJTIwZmlsZSUwQWZuJTIwJTNEJTIwZiUyMiU3Qm9zLnBhdGguYmFzZW5hbWUobW9kZWxfaWQpJTdEX3BpcGVsaW5lLndhdiUyMiUwQXNmLndyaXRlKGZuJTJDJTIwb3V0cHV0JTVCJTIyYXVkaW8lMjIlNUQlMkMlMjBvdXRwdXQlNUIlMjJzYW1wbGluZ19yYXRlJTIyJTVEKSUwQXByaW50KGYlMjJTYXZlZCUyMG91dHB1dCUyMHRvJTIwJTdCZm4lN0QlMjIp",highlighted:`<span class="hljs-keyword">import</span> os
<span class="hljs-keyword">import</span> soundfile <span class="hljs-keyword">as</span> sf
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> pipeline

model_id = <span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>   <span class="hljs-comment"># &quot;vibevoice/VibeVoice-7B-hf&quot;</span>
text = <span class="hljs-string">&quot;Hello, nice to meet you. How are you?&quot;</span>
pipe = pipeline(<span class="hljs-string">&quot;text-to-speech&quot;</span>, model=model_id)

<span class="hljs-comment"># Generate!</span>
conversation = [
    {
        <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: [
            {<span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: text},
            {
                <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/voices/en-Alice_woman.wav&quot;</span>,
            },
        ],
    }
]
<span class="hljs-comment"># optional kwargs for generation</span>
generate_kwargs = {<span class="hljs-string">&quot;guidance_scale&quot;</span>: <span class="hljs-number">1.3</span>, <span class="hljs-string">&quot;num_diffusion_steps&quot;</span>: <span class="hljs-number">10</span>}
output = pipe(conversation, generate_kwargs=generate_kwargs)

<span class="hljs-comment"># Save to file</span>
fn = <span class="hljs-string">f&quot;<span class="hljs-subst">{os.path.basename(model_id)}</span>_pipeline.wav&quot;</span>
sf.write(fn, output[<span class="hljs-string">&quot;audio&quot;</span>], output[<span class="hljs-string">&quot;sampling_rate&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Saved output to <span class="hljs-subst">{fn}</span>&quot;</span>)`,lang:"python",wrap:!1});var F=e(N,2);o(F,{title:"Training",local:"training",headingTag:"h3"});var Y=e(F,4);n(Y,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Qcm9jZXNzb3IlMkMlMjBBdXRvTW9kZWxGb3JUZXh0VG9XYXZlZm9ybSUwQSUwQSUwQW1vZGVsX2lkJTIwJTNEJTIwJTIydmliZXZvaWNlJTJGVmliZVZvaWNlLTEuNUItaGYlMjIlMjAlMjAlMjAlMjMlMjAlMjJ2aWJldm9pY2UlMkZWaWJlVm9pY2UtN0ItaGYlMjIlMEElMEElMjMlMjBMb2FkJTIwbW9kZWwlMjBhbmQlMjBwcm9jZXNzb3IlMEFwcm9jZXNzb3IlMjAlM0QlMjBBdXRvUHJvY2Vzc29yLmZyb21fcHJldHJhaW5lZChtb2RlbF9pZCklMEFtb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvclRleHRUb1dhdmVmb3JtLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjBtb2RlbF9pZCUyQyUwQSUyMCUyMCUyMCUyMGRpZmZ1c2lvbl9sb3NzX3dlaWdodCUzRDAuNzUlMkMlMjAlMjAlMjMlMjBieSUyMGRlZmF1bHQlMkMlMjBlcXVhbCUyMHdlaWdodGluZyUyMCgwLjUpJTIwb2YlMjBsYW5ndWFnZSUyMG1vZGVsaW5nJTIwbG9zcyUyMChDRSklMjBhbmQlMjBkaWZmdXNpb24lMjBsb3NzJTIwaXMlMjBhcHBsaWVkJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMEEpJTBBbW9kZWwudHJhaW4oKSUwQSUwQSUyMyUyMFByZXBhcmUlMjBiYXRjaCUyMG9mJTIwMiUwQWNvbnZlcnNhdGlvbiUyMCUzRCUyMCU1QiUwQSUyMCUyMCUyMCUyMCU1QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnJvbGUlMjIlM0ElMjAlMjIwJTIyJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyY29udGVudCUyMiUzQSUyMCU1QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJ0ZXh0JTIyJTJDJTIwJTIydGV4dCUyMiUzQSUyMCUyMlZpYmVWb2ljZSUyMGlzJTIwdGhpcyUyMG5vdmVsJTIwZnJhbWV3b3JrJTIwZGVzaWduZWQlMjBmb3IlMjBnZW5lcmF0aW5nJTIwZXhwcmVzc2l2ZSUyQyUyMGxvbmctZm9ybSUyQyUyMG11bHRpLXNwZWFrZXIlMkMlMjBjb252ZXJzYXRpb25hbCUyMGF1ZGlvLiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJhdWRpbyUyMiUyQyUyMCUyMnVybCUyMiUzQSUyMCUyMmh0dHBzJTNBJTJGJTJGaHVnZ2luZ2ZhY2UuY28lMkZkYXRhc2V0cyUyRmJlenphbSUyRnZpYmV2b2ljZV9zYW1wbGVzJTJGcmVzb2x2ZSUyRm1haW4lMkZyZWFsdGltZV9tb2RlbCUyRnZpYmV2b2ljZV90dHNfZ2VybWFuLndhdiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUwQSUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMCUyMyUyME5PVEUlM0ElMjBtdWx0aXBsZSUyMHNwZWFrZXJzJTIwbm90JTIwc3VwcG9ydGVkJTIweWV0JTBBJTIwJTIwJTIwJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIycm9sZSUyMiUzQSUyMCUyMjAlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJjb250ZW50JTIyJTNBJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIydHlwZSUyMiUzQSUyMCUyMnRleHQlMjIlMkMlMjAlMjJ0ZXh0JTIyJTNBJTIwJTIySGVsbG8lMjBldmVyeW9uZSUyMGFuZCUyMHdlbGNvbWUlMjB0byUyMHRoZSUyMFZpYmVWb2ljZSUyMHBvZGNhc3QuJTIwSSdtJTIweW91ciUyMGhvc3QlMkMlMjBBbGV4JTJDJTIwYW5kJTIwdG9kYXklMjB3ZSdyZSUyMGdldHRpbmclMjBpbnRvJTIwb25lJTIwb2YlMjB0aGUlMjBiaWdnZXN0JTIwZGViYXRlcyUyMGluJTIwYWxsJTIwb2YlMjBzcG9ydHMlM0ElMjB3aG8ncyUyMHRoZSUyMGdyZWF0ZXN0JTIwYmFza2V0YmFsbCUyMHBsYXllciUyMG9mJTIwYWxsJTIwdGltZSUzRiUyMEknbSUyMHNvJTIwZXhjaXRlZCUyMHRvJTIwaGF2ZSUyMFNhbSUyMGhlcmUlMjB0byUyMHRhbGslMjBhYm91dCUyMGl0JTIwd2l0aCUyMG1lLiUyMFRoYW5rcyUyMHNvJTIwbXVjaCUyMGZvciUyMGhhdmluZyUyMG1lJTJDJTIwQWxleC4lMjBBbmQlMjB5b3UncmUlMjBhYnNvbHV0ZWx5JTIwcmlnaHQuJTIwVGhpcyUyMHF1ZXN0aW9uJTIwYWx3YXlzJTIwYnJpbmdzJTIwb3V0JTIwc29tZSUyMHNlcmlvdXNseSUyMHN0cm9uZyUyMGZlZWxpbmdzLiUyME9rYXklMkMlMjBzbyUyMGxldCdzJTIwZ2V0JTIwcmlnaHQlMjBpbnRvJTIwaXQuJTIwRm9yJTIwbWUlMkMlMjBpdCUyMGhhcyUyMHRvJTIwYmUlMjBNaWNoYWVsJTIwSm9yZGFuLiUyMFNpeCUyMHRyaXBzJTIwdG8lMjB0aGUlMjBmaW5hbHMlMkMlMjBzaXglMjBjaGFtcGlvbnNoaXBzLiUyMFRoYXQlMjBraW5kJTIwb2YlMjBwZXJmZWN0aW9uJTIwaXMlMjBqdXN0JTIwaW5jcmVkaWJsZS4lMjBPaCUyMG1hbiUyQyUyMHRoZSUyMGZpcnN0JTIwdGhpbmclMjB0aGF0JTIwYWx3YXlzJTIwcG9wcyUyMGludG8lMjBteSUyMGhlYWQlMjBpcyUyMHRoYXQlMjBzaG90JTIwYWdhaW5zdCUyMHRoZSUyMENsZXZlbGFuZCUyMENhdmFsaWVycyUyMGJhY2slMjBpbiUyMCc4OS4lMjBKb3JkYW4lMjBqdXN0JTIwcmlzZXMlMkMlMjBoYW5ncyUyMGluJTIwdGhlJTIwYWlyJTIwZm9yZXZlciUyQyUyMGFuZCUyMGp1c3QlMjBzaW5rcyUyMGl0LiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJhdWRpbyUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnVybCUyMiUzQSUyMCUyMmh0dHBzJTNBJTJGJTJGaHVnZ2luZ2ZhY2UuY28lMkZkYXRhc2V0cyUyRmJlenphbSUyRnZpYmV2b2ljZV9zYW1wbGVzJTJGcmVzb2x2ZSUyRm1haW4lMkZleGFtcGxlX291dHB1dCUyRlZpYmVWb2ljZS0xLjVCX291dHB1dC53YXYlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlNUQlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlN0QlMEElMjAlMjAlMjAlMjAlNUQlMkMlMEElNUQlMEElMEElMjMlMjBQcm9jZXNzJTIwd2l0aCUyMGFwcGx5X2NoYXRfdGVtcGxhdGUlMjBhbmQlMjBvdXRwdXRfbGFiZWxzJTNEVHJ1ZSUyMGZvciUyMHRyYWluaW5nJTBBaW5wdXRzJTIwJTNEJTIwcHJvY2Vzc29yLmFwcGx5X2NoYXRfdGVtcGxhdGUoJTBBJTIwJTIwJTIwJTIwY29udmVyc2F0aW9uJTJDJTBBJTIwJTIwJTIwJTIwdG9rZW5pemUlM0RUcnVlJTJDJTBBJTIwJTIwJTIwJTIwcmV0dXJuX2RpY3QlM0RUcnVlJTJDJTBBJTIwJTIwJTIwJTIwcHJvY2Vzc29yX2t3YXJncyUzRCU3QiUyMm91dHB1dF9sYWJlbHMlMjIlM0ElMjBUcnVlJTdEJTJDJTBBKS50byhtb2RlbC5kZXZpY2UlMkMlMjBtb2RlbC5kdHlwZSklMEElMEElMjMlMjBGb3J3YXJkJTIwcGFzcyUwQW91dHB1dHMlMjAlM0QlMjBtb2RlbCgqKmlucHV0cyUyQyUyMGRkcG1fYmF0Y2hfbXVsdGlwbGllciUzRDIlMkMlMjBudW1fZGlmZnVzaW9uX3N0ZXBzJTNEMiklMEFwcmludChmJTIyVG90YWwlMjBsb3NzJTNBJTIwJTdCb3V0cHV0cy5sb3NzLml0ZW0oKSUzQS40ZiU3RCUyMiklMEElMEElMjMlMjBCYWNrd2FyZCUyMHBhc3MlMEFvdXRwdXRzLmxvc3MuYmFja3dhcmQoKQ==",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoProcessor, AutoModelForTextToWaveform


model_id = <span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>   <span class="hljs-comment"># &quot;vibevoice/VibeVoice-7B-hf&quot;</span>

<span class="hljs-comment"># Load model and processor</span>
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForTextToWaveform.from_pretrained(
    model_id,
    diffusion_loss_weight=<span class="hljs-number">0.75</span>,  <span class="hljs-comment"># by default, equal weighting (0.5) of language modeling loss (CE) and diffusion loss is applied</span>
    device_map=<span class="hljs-string">&quot;auto&quot;</span>
)
model.train()

<span class="hljs-comment"># Prepare batch of 2</span>
conversation = [
    [
        {
            <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>,
            <span class="hljs-string">&quot;content&quot;</span>: [
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;VibeVoice is this novel framework designed for generating expressive, long-form, multi-speaker, conversational audio.&quot;</span>,
                },
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/realtime_model/vibevoice_tts_german.wav&quot;</span>,
                },
            ],
        }
    ],
    <span class="hljs-comment"># <span class="hljs-doctag">NOTE:</span> multiple speakers not supported yet</span>
    [
        {
            <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>,
            <span class="hljs-string">&quot;content&quot;</span>: [
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;Hello everyone and welcome to the VibeVoice podcast. I&#x27;m your host, Alex, and today we&#x27;re getting into one of the biggest debates in all of sports: who&#x27;s the greatest basketball player of all time? I&#x27;m so excited to have Sam here to talk about it with me. Thanks so much for having me, Alex. And you&#x27;re absolutely right. This question always brings out some seriously strong feelings. Okay, so let&#x27;s get right into it. For me, it has to be Michael Jordan. Six trips to the finals, six championships. That kind of perfection is just incredible. Oh man, the first thing that always pops into my head is that shot against the Cleveland Cavaliers back in &#x27;89. Jordan just rises, hangs in the air forever, and just sinks it.&quot;</span>,
                },
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>,
                    <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/example_output/VibeVoice-1.5B_output.wav&quot;</span>,
                },
            ],
        }
    ],
]

<span class="hljs-comment"># Process with apply_chat_template and output_labels=True for training</span>
inputs = processor.apply_chat_template(
    conversation,
    tokenize=<span class="hljs-literal">True</span>,
    return_dict=<span class="hljs-literal">True</span>,
    processor_kwargs={<span class="hljs-string">&quot;output_labels&quot;</span>: <span class="hljs-literal">True</span>},
).to(model.device, model.dtype)

<span class="hljs-comment"># Forward pass</span>
outputs = model(**inputs, ddpm_batch_multiplier=<span class="hljs-number">2</span>, num_diffusion_steps=<span class="hljs-number">2</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Total loss: <span class="hljs-subst">{outputs.loss.item():<span class="hljs-number">.4</span>f}</span>&quot;</span>)

<span class="hljs-comment"># Backward pass</span>
outputs.loss.backward()`,lang:"python",wrap:!1});var E=e(Y,2);o(E,{title:"Torch compile",local:"torch-compile",headingTag:"h3"});var S=e(E,6);n(S,{code:"aW1wb3J0JTIwb3MlMEFpbXBvcnQlMjB0aW1lJTBBaW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwQXV0b01vZGVsRm9yVGV4dFRvV2F2ZWZvcm0lMkMlMjBBdXRvUHJvY2Vzc29yJTJDJTIwQ29tcGlsZUNvbmZpZyUwQSUwQSUwQW1vZGVsX2lkJTIwJTNEJTIwJTIydmliZXZvaWNlJTJGVmliZVZvaWNlLTEuNUItaGYlMjIlMjAlMjAlMjAlMjMlMjAlMjJ2aWJldm9pY2UlMkZWaWJlVm9pY2UtN0ItaGYlMjIlMEFudW1fd2FybXVwJTIwJTNEJTIwNSUwQW1heF9uZXdfdG9rZW5zJTIwJTNEJTIwMTI4JTBBJTBBdG9yY2guc2V0X2Zsb2F0MzJfbWF0bXVsX3ByZWNpc2lvbiglMjJoaWdoJTIyKSUwQSUwQSUyMyUyMExvYWQlMjBwcm9jZXNzb3IlMjAlMkIlMjBtb2RlbCUwQXByb2Nlc3NvciUyMCUzRCUyMEF1dG9Qcm9jZXNzb3IuZnJvbV9wcmV0cmFpbmVkKG1vZGVsX2lkKSUwQW1vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yVGV4dFRvV2F2ZWZvcm0uZnJvbV9wcmV0cmFpbmVkKG1vZGVsX2lkJTJDJTIwZHR5cGUlM0R0b3JjaC5iZmxvYXQxNiUyQyUyMGRldmljZV9tYXAlM0QlMjJhdXRvJTIyKS5ldmFsKCklMEElMEElMjMlMjBQcmVwYXJlJTIwaW5wdXRzJTBBY29udmVyc2F0aW9uJTIwJTNEJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIycm9sZSUyMiUzQSUyMCUyMjAlMjIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJjb250ZW50JTIyJTNBJTIwJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTdCJTIydHlwZSUyMiUzQSUyMCUyMnRleHQlMjIlMkMlMjAlMjJ0ZXh0JTIyJTNBJTIwJTIyVmliZVZvaWNlJTIwaXMlMjBhJTIwbm92ZWwlMjBmcmFtZXdvcmslMjBmb3IlMjBnZW5lcmF0aW5nJTIwZXhwcmVzc2l2ZSUyMGF1ZGlvLiUyMiU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMnR5cGUlMjIlM0ElMjAlMjJhdWRpbyUyMiUyQyUyMCUyMnVybCUyMiUzQSUyMCUyMmh0dHBzJTNBJTJGJTJGaHVnZ2luZ2ZhY2UuY28lMkZkYXRhc2V0cyUyRmJlenphbSUyRnZpYmV2b2ljZV9zYW1wbGVzJTJGcmVzb2x2ZSUyRm1haW4lMkZyZWFsdGltZV9tb2RlbCUyRnZpYmV2b2ljZV90dHNfZ2VybWFuLndhdiUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCU3RCUwQSUyMCUyMCUyMCUyMCU1RCUyQyUwQSU1RCUyMColMjA0JTIwJTIwJTIzJTIwYmF0Y2glMjBzaXplJTIwNCUwQWlucHV0cyUyMCUzRCUyMHByb2Nlc3Nvci5hcHBseV9jaGF0X3RlbXBsYXRlKCUwQSUyMCUyMCUyMCUyMGNvbnZlcnNhdGlvbiUyQyUyMHRva2VuaXplJTNEVHJ1ZSUyQyUyMHJldHVybl9kaWN0JTNEVHJ1ZSUyQyUyMGFkZF9nZW5lcmF0aW9uX3Byb21wdCUzRFRydWUlMkMlMEEpLnRvKG1vZGVsLmRldmljZSUyQyUyMG1vZGVsLmR0eXBlKSUwQSUwQWNvbXBpbGVfY29uZmlnJTIwJTNEJTIwQ29tcGlsZUNvbmZpZyhtb2RlJTNEJTIyZGVmYXVsdCUyMiUyQyUyMGR5bmFtaWMlM0RGYWxzZSklMEElMEFnZW5lcmF0ZV9rd2FyZ3MlMjAlM0QlMjBkaWN0KCUwQSUyMCUyMCUyMCUyMCoqaW5wdXRzJTJDJTBBJTIwJTIwJTIwJTIwbWF4X25ld190b2tlbnMlM0RtYXhfbmV3X3Rva2VucyUyQyUwQSUyMCUyMCUyMCUyMGNhY2hlX2ltcGxlbWVudGF0aW9uJTNEJTIyc3RhdGljJTIyJTJDJTBBJTIwJTIwJTIwJTIwY29tcGlsZV9jb25maWclM0Rjb21waWxlX2NvbmZpZyUyQyUwQSklMEElMEElMjMlMjBXYXJtdXAlMEFwcmludCglMjJXYXJtaW5nJTIwdXAuLi4lMjIpJTBBd2FybXVwX3N0YXJ0JTIwJTNEJTIwdGltZS50aW1lKCklMEF3aXRoJTIwdG9yY2guaW5mZXJlbmNlX21vZGUoKSUzQSUwQSUyMCUyMCUyMCUyMGZvciUyMF8lMjBpbiUyMHJhbmdlKG51bV93YXJtdXApJTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwdG9yY2guY29tcGlsZXIuY3VkYWdyYXBoX21hcmtfc3RlcF9iZWdpbigpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwXyUyMCUzRCUyMG1vZGVsLmdlbmVyYXRlKCoqZ2VuZXJhdGVfa3dhcmdzKSUwQXRvcmNoLmN1ZGEuc3luY2hyb25pemUoKSUwQXByaW50KGYlMjJXYXJtdXAlMjBjb21wbGV0ZSUyMGluJTIwJTdCdGltZS50aW1lKCklMjAtJTIwd2FybXVwX3N0YXJ0JTNBLjJmJTdEcy4lMjBSZWFkeSElMjIpJTBBJTBBJTIzJTIwQXBwbHklMjBtb2RlbCUwQXdpdGglMjB0b3JjaC5pbmZlcmVuY2VfbW9kZSgpJTNBJTBBJTIwJTIwJTIwJTIwdG9yY2guY29tcGlsZXIuY3VkYWdyYXBoX21hcmtfc3RlcF9iZWdpbigpJTBBJTIwJTIwJTIwJTIwYXVkaW8lMjAlM0QlMjBtb2RlbC5nZW5lcmF0ZSgqKmdlbmVyYXRlX2t3YXJncyklMEFvdXRwdXRfZm9sZGVyJTIwJTNEJTIwZiUyMiU3Qm9zLnBhdGguYmFzZW5hbWUobW9kZWxfaWQpJTdEX2NvbXBpbGVkX291dHB1dCUyMiUwQXByb2Nlc3Nvci5zYXZlX2F1ZGlvKGF1ZGlvJTJDJTIwb3V0cHV0X2ZvbGRlciklMEFwcmludChmJTIyU2F2ZWQlMjBvdXRwdXQlMjB0byUyMCU3Qm91dHB1dF9mb2xkZXIlN0QlMjIp",highlighted:`<span class="hljs-keyword">import</span> os
<span class="hljs-keyword">import</span> time
<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoModelForTextToWaveform, AutoProcessor, CompileConfig


model_id = <span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>   <span class="hljs-comment"># &quot;vibevoice/VibeVoice-7B-hf&quot;</span>
num_warmup = <span class="hljs-number">5</span>
max_new_tokens = <span class="hljs-number">128</span>

torch.set_float32_matmul_precision(<span class="hljs-string">&quot;high&quot;</span>)

<span class="hljs-comment"># Load processor + model</span>
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForTextToWaveform.from_pretrained(model_id, dtype=torch.bfloat16, device_map=<span class="hljs-string">&quot;auto&quot;</span>).<span class="hljs-built_in">eval</span>()

<span class="hljs-comment"># Prepare inputs</span>
conversation = [
    [
        {
            <span class="hljs-string">&quot;role&quot;</span>: <span class="hljs-string">&quot;0&quot;</span>,
            <span class="hljs-string">&quot;content&quot;</span>: [
                {<span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>: <span class="hljs-string">&quot;VibeVoice is a novel framework for generating expressive audio.&quot;</span>},
                {
                    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;audio&quot;</span>, <span class="hljs-string">&quot;url&quot;</span>: <span class="hljs-string">&quot;https://huggingface.co/datasets/bezzam/vibevoice_samples/resolve/main/realtime_model/vibevoice_tts_german.wav&quot;</span>,
                },
            ],
        }
    ],
] * <span class="hljs-number">4</span>  <span class="hljs-comment"># batch size 4</span>
inputs = processor.apply_chat_template(
    conversation, tokenize=<span class="hljs-literal">True</span>, return_dict=<span class="hljs-literal">True</span>, add_generation_prompt=<span class="hljs-literal">True</span>,
).to(model.device, model.dtype)

compile_config = CompileConfig(mode=<span class="hljs-string">&quot;default&quot;</span>, dynamic=<span class="hljs-literal">False</span>)

generate_kwargs = <span class="hljs-built_in">dict</span>(
    **inputs,
    max_new_tokens=max_new_tokens,
    cache_implementation=<span class="hljs-string">&quot;static&quot;</span>,
    compile_config=compile_config,
)

<span class="hljs-comment"># Warmup</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Warming up...&quot;</span>)
warmup_start = time.time()
<span class="hljs-keyword">with</span> torch.inference_mode():
    <span class="hljs-keyword">for</span> _ <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(num_warmup):
        torch.compiler.cudagraph_mark_step_begin()
        _ = model.generate(**generate_kwargs)
torch.cuda.synchronize()
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Warmup complete in <span class="hljs-subst">{time.time() - warmup_start:<span class="hljs-number">.2</span>f}</span>s. Ready!&quot;</span>)

<span class="hljs-comment"># Apply model</span>
<span class="hljs-keyword">with</span> torch.inference_mode():
    torch.compiler.cudagraph_mark_step_begin()
    audio = model.generate(**generate_kwargs)
output_folder = <span class="hljs-string">f&quot;<span class="hljs-subst">{os.path.basename(model_id)}</span>_compiled_output&quot;</span>
processor.save_audio(audio, output_folder)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Saved output to <span class="hljs-subst">{output_folder}</span>&quot;</span>)`,lang:"python",wrap:!1});var x=e(S,2);o(x,{title:"VibeVoiceConfig",local:"transformers.VibeVoiceConfig",headingTag:"h2"});var p=e(x,2),H=a(p);t(H,{name:"class transformers.VibeVoiceConfig",anchor:"transformers.VibeVoiceConfig",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/configuration_vibevoice.py#L49",parameters:[{name:"transformers_version",val:": str | None = None"},{name:"architectures",val:": list[str] | None = None"},{name:"output_hidden_states",val:": bool | None = False"},{name:"return_dict",val:": bool | None = True"},{name:"dtype",val:": str | torch.dtype | None = None"},{name:"chunk_size_feed_forward",val:": int = 0"},{name:"is_encoder_decoder",val:": bool = False"},{name:"id2label",val:": dict[int, str] | dict[str, str] | None = None"},{name:"label2id",val:": dict[str, int] | dict[str, str] | None = None"},{name:"problem_type",val:": Literal['regression', 'single_label_classification', 'multi_label_classification'] | None = None"},{name:"audio_config",val:": dict | transformers.configuration_utils.PreTrainedConfig | None = None"},{name:"semantic_model_config",val:": dict | transformers.configuration_utils.PreTrainedConfig | None = None"},{name:"text_config",val:": dict | transformers.configuration_utils.PreTrainedConfig | None = None"},{name:"diffusion_head_config",val:": dict | transformers.configuration_utils.PreTrainedConfig | None = None"},{name:"pad_token_id",val:": int = 151643"},{name:"eos_token_id",val:": int = 151643"},{name:"audio_bos_token_id",val:": int = 151652"},{name:"audio_eos_token_id",val:": int = 151653"},{name:"audio_token_id",val:": int = 151654"},{name:"diffusion_loss_weight",val:": float = 0.5"}],parametersDescription:[{anchor:"transformers.VibeVoiceConfig.audio_config",description:`<strong>audio_config</strong> (<code>Union[dict, ~configuration_utils.PreTrainedConfig]</code>, <em>optional</em>) &#x2014;
The config object or dictionary of the audio backbone.`,name:"audio_config"},{anchor:"transformers.VibeVoiceConfig.semantic_model_config",description:`<strong>semantic_model_config</strong> (<code>Union[AutoConfig, dict]</code>, <em>optional</em>) &#x2014;
The config object or dictionary of the semantic tokenizer encoder. This tokenizer extracts semantic features from audio.`,name:"semantic_model_config"},{anchor:"transformers.VibeVoiceConfig.text_config",description:`<strong>text_config</strong> (<code>Union[dict, ~configuration_utils.PreTrainedConfig]</code>, <em>optional</em>) &#x2014;
The config object or dictionary of the text backbone.`,name:"text_config"},{anchor:"transformers.VibeVoiceConfig.diffusion_head_config",description:`<strong>diffusion_head_config</strong> (<code>Union[VibeVoiceDiffusionHeadConfig, dict]</code>, <em>optional</em>) &#x2014;
The config object or dictionary of the diffusion head used to synthesize acoustic latents.`,name:"diffusion_head_config"},{anchor:"transformers.VibeVoiceConfig.pad_token_id",description:`<strong>pad_token_id</strong> (<code>int</code>, <em>optional</em>, defaults to <code>151643</code>) &#x2014;
Token id used for padding in the vocabulary.`,name:"pad_token_id"},{anchor:"transformers.VibeVoiceConfig.eos_token_id",description:`<strong>eos_token_id</strong> (<code>int</code>, <em>optional</em>, defaults to <code>151643</code>) &#x2014;
Token id used for end-of-stream in the vocabulary.`,name:"eos_token_id"},{anchor:"transformers.VibeVoiceConfig.audio_bos_token_id",description:`<strong>audio_bos_token_id</strong> (<code>int</code>, <em>optional</em>, defaults to 151652) &#x2014;
The token ID indicating the start of audio tokens.`,name:"audio_bos_token_id"},{anchor:"transformers.VibeVoiceConfig.audio_eos_token_id",description:`<strong>audio_eos_token_id</strong> (<code>int</code>, <em>optional</em>, defaults to 151653) &#x2014;
The token ID indicating the end of audio tokens.`,name:"audio_eos_token_id"},{anchor:"transformers.VibeVoiceConfig.audio_token_id",description:`<strong>audio_token_id</strong> (<code>int</code>, <em>optional</em>, defaults to <code>151654</code>) &#x2014;
The audio token index used as a placeholder for input audio.`,name:"audio_token_id"},{anchor:"transformers.VibeVoiceConfig.diffusion_loss_weight",description:`<strong>diffusion_loss_weight</strong> (<code>float</code>, <em>optional</em>, defaults to 0.5) &#x2014;
The weight of the diffusion loss in the overall loss computation. The cross entropy loss for the language
modeling head is weighted by <code>(1 - diffusion_loss_weight)</code>.`,name:"diffusion_loss_weight"}]});var ye=e(H,6);ce(ye,{anchor:"transformers.VibeVoiceConfig.example",children:(s,r)=>{n(s,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMFZpYmVWb2ljZUZvckNvbmRpdGlvbmFsR2VuZXJhdGlvbiUyQyUyMFZpYmVWb2ljZUNvbmZpZyUwQSUwQSUyMyUyMEluaXRpYWxpemluZyUyMGElMjBWaWJlVm9pY2UlMjBjb25maWd1cmF0aW9uJTBBY29uZmlndXJhdGlvbiUyMCUzRCUyMFZpYmVWb2ljZUNvbmZpZygpJTBBJTBBJTIzJTIwSW5pdGlhbGl6aW5nJTIwYSUyMDEuNUIlMjBtb2RlbCUyMHdpdGglMjByYW5kb20lMjB3ZWlnaHRzJTBBbW9kZWwlMjAlM0QlMjBWaWJlVm9pY2VGb3JDb25kaXRpb25hbEdlbmVyYXRpb24oY29uZmlndXJhdGlvbiklMEElMEElMjMlMjBBY2Nlc3NpbmclMjB0aGUlMjBtb2RlbCUyMGNvbmZpZ3VyYXRpb24lMEFjb25maWd1cmF0aW9uJTIwJTNEJTIwbW9kZWwuY29uZmln",highlighted:`<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> VibeVoiceForConditionalGeneration, VibeVoiceConfig

<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-comment"># Initializing a VibeVoice configuration</span>
<span class="hljs-meta">&gt;&gt;&gt; </span>configuration = VibeVoiceConfig()

<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-comment"># Initializing a 1.5B model with random weights</span>
<span class="hljs-meta">&gt;&gt;&gt; </span>model = VibeVoiceForConditionalGeneration(configuration)

<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-comment"># Accessing the model configuration</span>
<span class="hljs-meta">&gt;&gt;&gt; </span>configuration = model.config`,lang:"python",wrap:!1})},$$slots:{default:!0}}),l(p);var L=e(p,2);o(L,{title:"VibeVoiceDiffusionHeadConfig",local:"transformers.VibeVoiceDiffusionHeadConfig",headingTag:"h2"});var y=e(L,2),me=a(y);t(me,{name:"class transformers.VibeVoiceDiffusionHeadConfig",anchor:"transformers.VibeVoiceDiffusionHeadConfig",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/configuration_vibevoice.py#L24",parameters:[{name:"transformers_version",val:": str | None = None"},{name:"architectures",val:": list[str] | None = None"},{name:"output_hidden_states",val:": bool | None = False"},{name:"return_dict",val:": bool | None = True"},{name:"dtype",val:": str | torch.dtype | None = None"},{name:"chunk_size_feed_forward",val:": int = 0"},{name:"is_encoder_decoder",val:": bool = False"},{name:"id2label",val:": dict[int, str] | dict[str, str] | None = None"},{name:"label2id",val:": dict[str, int] | dict[str, str] | None = None"},{name:"problem_type",val:": Literal['regression', 'single_label_classification', 'multi_label_classification'] | None = None"},{name:"hidden_size",val:": int = 1536"},{name:"latent_size",val:": int = 64"},{name:"num_hidden_layers",val:": int = 4"},{name:"intermediate_size",val:": int = 4608"},{name:"rms_norm_eps",val:": float = 1e-05"},{name:"hidden_act",val:": str = 'silu'"},{name:"frequency_embedding_size",val:": int = 256"},{name:"diffusion_max_period",val:": int = 10000"},{name:"mlp_bias",val:": bool = False"}],parametersDescription:[{anchor:"transformers.VibeVoiceDiffusionHeadConfig.hidden_size",description:`<strong>hidden_size</strong> (<code>int</code>, <em>optional</em>, defaults to <code>1536</code>) &#x2014;
Dimension of the hidden representations.`,name:"hidden_size"},{anchor:"transformers.VibeVoiceDiffusionHeadConfig.latent_size",description:`<strong>latent_size</strong> (<code>int</code>, <em>optional</em>, defaults to 64) &#x2014;
Dimensionality of the acoustic latents the head denoises.`,name:"latent_size"},{anchor:"transformers.VibeVoiceDiffusionHeadConfig.num_hidden_layers",description:`<strong>num_hidden_layers</strong> (<code>int</code>, <em>optional</em>, defaults to <code>4</code>) &#x2014;
Number of hidden layers in the Transformer decoder.`,name:"num_hidden_layers"},{anchor:"transformers.VibeVoiceDiffusionHeadConfig.intermediate_size",description:`<strong>intermediate_size</strong> (<code>int</code>, <em>optional</em>, defaults to <code>4608</code>) &#x2014;
Dimension of the MLP representations.`,name:"intermediate_size"},{anchor:"transformers.VibeVoiceDiffusionHeadConfig.rms_norm_eps",description:`<strong>rms_norm_eps</strong> (<code>float</code>, <em>optional</em>, defaults to <code>1e-05</code>) &#x2014;
The epsilon used by the rms normalization layers.`,name:"rms_norm_eps"},{anchor:"transformers.VibeVoiceDiffusionHeadConfig.hidden_act",description:`<strong>hidden_act</strong> (<code>str</code>, <em>optional</em>, defaults to <code>silu</code>) &#x2014;
The non-linear activation function (function or string) in the decoder. For example, <code>&quot;gelu&quot;</code>,
<code>&quot;relu&quot;</code>, <code>&quot;silu&quot;</code>, etc.`,name:"hidden_act"},{anchor:"transformers.VibeVoiceDiffusionHeadConfig.frequency_embedding_size",description:`<strong>frequency_embedding_size</strong> (<code>int</code>, <em>optional</em>, defaults to 256) &#x2014;
The size of the sinusoidal frequency embedding for timestep encoding in the diffusion head.`,name:"frequency_embedding_size"},{anchor:"transformers.VibeVoiceDiffusionHeadConfig.diffusion_max_period",description:`<strong>diffusion_max_period</strong> (<code>int</code>, <em>optional</em>, defaults to 10000) &#x2014;
The maximum period for the sinusoidal frequency embedding in the diffusion head.`,name:"diffusion_max_period"},{anchor:"transformers.VibeVoiceDiffusionHeadConfig.mlp_bias",description:`<strong>mlp_bias</strong> (<code>bool</code>, <em>optional</em>, defaults to <code>False</code>) &#x2014;
Whether to use a bias in up_proj, down_proj and gate_proj layers in the MLP layers.`,name:"mlp_bias"}]}),d(4),l(y);var D=e(y,2);o(D,{title:"VibeVoiceProcessor",local:"transformers.VibeVoiceProcessor",headingTag:"h2"});var m=e(D,2),P=a(m);t(P,{name:"class transformers.VibeVoiceProcessor",anchor:"transformers.VibeVoiceProcessor",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/processing_vibevoice.py#L38",parameters:[{name:"feature_extractor",val:""},{name:"tokenizer",val:""},{name:"chat_template",val:" = None"},{name:"audio_bos_token",val:" = '<|vision_start|>'"},{name:"audio_eos_token",val:" = '<|vision_end|>'"},{name:"audio_token",val:" = '<|vision_pad|>'"}],parametersDescription:[{anchor:"transformers.VibeVoiceProcessor.feature_extractor",description:`<strong>feature_extractor</strong> (<code>VibeVoiceAcousticTokenizerFeatureExtractor</code>) &#x2014;
The feature extractor is a required input.`,name:"feature_extractor"},{anchor:"transformers.VibeVoiceProcessor.tokenizer",description:`<strong>tokenizer</strong> (<code>Qwen2TokenizerFast</code>) &#x2014;
The tokenizer is a required input.`,name:"tokenizer"},{anchor:"transformers.VibeVoiceProcessor.chat_template",description:`<strong>chat_template</strong> (<code>str</code>) &#x2014;
A Jinja template to convert lists of messages in a chat into a tokenizable string.`,name:"chat_template"},{anchor:"transformers.VibeVoiceProcessor.audio_bos_token",description:`<strong>audio_bos_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;|vision_start|&gt;&quot;</code>) &#x2014;
The token used to indicate the beginning of audio generation.`,name:"audio_bos_token"},{anchor:"transformers.VibeVoiceProcessor.audio_eos_token",description:`<strong>audio_eos_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;|vision_end|&gt;&quot;</code>) &#x2014;
The token used to indicate the end of audio generation.`,name:"audio_eos_token"},{anchor:"transformers.VibeVoiceProcessor.audio_token",description:`<strong>audio_token</strong> (<code>str</code>, <em>optional</em>, defaults to <code>&quot;&lt;|vision_pad|&gt;&quot;</code>) &#x2014;
The token used to indicate to continue generating audio.`,name:"audio_token"}]});var K=e(P,6),ue=a(K);t(ue,{name:"__call__",anchor:"transformers.VibeVoiceProcessor.__call__",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/processing_vibevoice.py#L92",parameters:[{name:"text",val:": str | list[str] | list[list[str]]"},{name:"audio",val:": typing.Union[numpy.ndarray, ForwardRef('torch.Tensor'), collections.abc.Sequence[numpy.ndarray], collections.abc.Sequence['torch.Tensor'], NoneType] = None"},{name:"output_labels",val:": bool | None = False"},{name:"**kwargs",val:": *<class 'transformers.processing_utils.ProcessingKwargs'>"}],parametersDescription:[{anchor:"transformers.VibeVoiceProcessor.__call__.text",description:`<strong>text</strong> (<code>str</code>, <code>List[str]</code>) &#x2014;
The input text(s) to process, typically prepared by apply_chat_template with audio token placeholders.`,name:"text"},{anchor:"transformers.VibeVoiceProcessor.__call__.audio",description:`<strong>audio</strong> (<code>List[Union[str, np.ndarray]]</code>, <em>optional</em>) &#x2014;
Audio samples for speaker voice cloning. Should match the number of audio token placeholders in text.`,name:"audio"},{anchor:"transformers.VibeVoiceProcessor.__call__.output_labels",description:`<strong>output_labels</strong> (<code>bool</code>, <em>optional</em>, default=False) &#x2014;
Whether to return labels for training.`,name:"output_labels"},{anchor:"transformers.VibeVoiceProcessor.__call__.*kwargs",description:`*<strong>*kwargs</strong> &#x2014;
Additional keyword arguments passed to the tokenizer and feature extractor.`,name:"*kwargs"},{anchor:"transformers.VibeVoiceProcessor.__call__.return_mm_token_type_ids",description:`<strong>return_mm_token_type_ids</strong> (<code>bool</code>, <em>kwargs</em>) &#x2014;
Whether to return multimodal token type ids indicating multimodal placeholder token positions.`,name:"return_mm_token_type_ids"},{anchor:"transformers.VibeVoiceProcessor.__call__.return_text_replacement_offsets",description:`<strong>return_text_replacement_offsets</strong> (<code>bool</code>, <em>kwargs</em>) &#x2014;
Whether to return character offsets for each multimodal placeholder and its replacement.`,name:"return_text_replacement_offsets"},{anchor:"transformers.VibeVoiceProcessor.__call__.return_tensors",description:`<strong>return_tensors</strong> (<code>str</code> or <a href="/docs/transformers/v5.27.0/en/internal/file_utils#transformers.TensorType">TensorType</a>, <em>optional</em>) &#x2014;
If set, will return tensors of a particular framework. Acceptable values are:
<ul>
<li><code>&apos;pt&apos;</code>: Return PyTorch <code>torch.Tensor</code> objects.</li>
<li><code>&apos;np&apos;</code>: Return NumPy <code>np.ndarray</code> objects.</li>
</ul>`,name:"return_tensors"},{anchor:"transformers.VibeVoiceProcessor.__call__.*kwargs",description:`*<strong>*kwargs</strong> (<a href="/docs/transformers/v5.27.0/en/main_classes/processors#transformers.ProcessingKwargs">ProcessingKwargs</a>, <em>optional</em>) &#x2014;
Additional processing options for each modality (text, images, videos, audio). Model-specific parameters
are listed above; see the TypedDict class for the complete list of supported arguments.`,name:"*kwargs"}],returnDescription:`
<p>A <a
  href="/docs/transformers/v5.27.0/en/main_classes/feature_extractor#transformers.BatchFeature"
>BatchFeature</a> with the following fields:</p>
<ul>
<li><strong>input_ids</strong> — List of token ids to be fed to the model.</li>
<li><strong>attention_mask</strong> — List of indices specifying which tokens should be attended to by the model (when
<code>return_attention_mask=True</code>).</li>
<li><strong>input_values</strong> — List of audio values to be fed to the model. Returned when <code>audio</code> is not <code>None</code>.</li>
<li><strong>padding_mask</strong> — List of indices specifying which audio frames should be attended to by the model.
Returned when <code>audio</code> is not <code>None</code>.</li>
<li><strong>labels</strong> — Labels for language model training. Padding and audio diffusion tokens are masked with
-100 (audio diffusion token embeddings are replaced by audio features, so their token identity is not a
meaningful target). Audio bos/eos and text eos tokens are kept as targets so the LM learns when to start
and stop generating audio. Returned when <code>output_labels=True</code>.</li>
<li><strong>acoustic_loss_mask</strong> — Boolean mask for positions where diffusion loss is computed. True at audio
diffusion token positions. Returned when <code>output_labels=True</code>.</li>
</ul>
`,returnType:`
<p><a
  href="/docs/transformers/v5.27.0/en/main_classes/feature_extractor#transformers.BatchFeature"
>BatchFeature</a></p>
`}),l(K),l(m);var O=e(m,2);o(O,{title:"VibeVoiceForConditionalGeneration",local:"transformers.VibeVoiceForConditionalGeneration",headingTag:"h2"});var u=e(O,2),$=a(u);t($,{name:"class transformers.VibeVoiceForConditionalGeneration",anchor:"transformers.VibeVoiceForConditionalGeneration",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/modeling_vibevoice.py#L368",parameters:[{name:"config",val:": VibeVoiceConfig"}],parametersDescription:[{anchor:"transformers.VibeVoiceForConditionalGeneration.config",description:`<strong>config</strong> (<a href="/docs/transformers/v5.27.0/en/model_doc/vibevoice#transformers.VibeVoiceConfig">VibeVoiceConfig</a>) &#x2014;
Model configuration class with all the parameters of the model. Initializing with a config file does not
load the weights associated with the model, only the configuration. Check out the
<a href="/docs/transformers/v5.27.0/en/main_classes/model#transformers.PreTrainedModel.from_pretrained">from_pretrained()</a> method to load the model weights.`,name:"config"}]});var h=e($,8),ee=a(h);t(ee,{name:"forward",anchor:"transformers.VibeVoiceForConditionalGeneration.forward",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/modeling_vibevoice.py#L423",parameters:[{name:"input_ids",val:": LongTensor = None"},{name:"inputs_embeds",val:": typing.Optional[torch.Tensor] = None"},{name:"labels",val:": typing.Optional[torch.LongTensor] = None"},{name:"logits_to_keep",val:": int | slice = 0"},{name:"input_values",val:": typing.Optional[torch.Tensor] = None"},{name:"padding_mask",val:": typing.Optional[torch.BoolTensor] = None"},{name:"acoustic_loss_mask",val:": typing.Optional[torch.BoolTensor] = None"},{name:"noise_scheduler",val:": object | None = None"},{name:"ddpm_batch_multiplier",val:": int = 4"},{name:"num_diffusion_steps",val:": int = 10"},{name:"sample",val:": bool = True"},{name:"**kwargs",val:""}],parametersDescription:[{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.input_ids",description:`<strong>input_ids</strong> (<code>torch.LongTensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
Indices of input sequence tokens in the vocabulary. Padding will be ignored by default.
<p>Indices can be obtained using <a href="/docs/transformers/v5.27.0/en/model_doc/auto#transformers.AutoTokenizer">AutoTokenizer</a>. See <a href="/docs/transformers/v5.27.0/en/internal/tokenization_utils#transformers.PreTrainedTokenizerBase.encode">PreTrainedTokenizer.encode()</a> and
<a href="/docs/transformers/v5.27.0/en/internal/tokenization_utils#transformers.PreTrainedTokenizerBase.__call__">PreTrainedTokenizer.<strong>call</strong>()</a> for details.</p>
<p><a href="../glossary#input-ids">What are input IDs?</a></p>`,name:"input_ids"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.inputs_embeds",description:`<strong>inputs_embeds</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length, hidden_size)</code>, <em>optional</em>) &#x2014;
Optionally, instead of passing <code>input_ids</code> you can choose to directly pass an embedded representation. This
is useful if you want more control over how to convert <code>input_ids</code> indices into associated vectors than the
model&#x2019;s internal embedding lookup matrix.`,name:"inputs_embeds"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.labels",description:`<strong>labels</strong> (<code>torch.LongTensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
Labels for computing the masked language modeling loss. Indices should either be in <code>[0, ..., config.vocab_size]</code> or -100 (see <code>input_ids</code> docstring). Tokens with indices set to <code>-100</code> are ignored
(masked), the loss is only computed for the tokens with labels in <code>[0, ..., config.vocab_size]</code>.`,name:"labels"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.logits_to_keep",description:`<strong>logits_to_keep</strong> (<code>Union[int, slice]</code>, <em>optional</em>, defaults to <code>0</code>) &#x2014;
If an <code>int</code>, compute logits for the last <code>logits_to_keep</code> tokens. If <code>0</code>, calculate logits for all
<code>input_ids</code> (special case). Only last token logits are needed for generation, and calculating them only for that
token can save memory, which becomes pretty significant for long sequences or large vocabulary size.
If a <code>torch.Tensor</code>, must be 1D corresponding to the indices to keep in the sequence length dimension.
This is useful when using packed tensor format (single dimension for batch and sequence length).`,name:"logits_to_keep"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.input_values",description:`<strong>input_values</strong> (<code>torch.Tensor</code>, <em>optional</em>) &#x2014;
Preprocessed audio waveform for voice cloning.`,name:"input_values"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.padding_mask",description:`<strong>padding_mask</strong> (<code>torch.BoolTensor</code>, <em>optional</em>) &#x2014;
Masks indicating valid input frames.`,name:"padding_mask"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.acoustic_loss_mask",description:`<strong>acoustic_loss_mask</strong> (<code>torch.BoolTensor</code>, <em>optional</em>) &#x2014;
Mask to compute diffusion loss only on specific acoustic tokens.`,name:"acoustic_loss_mask"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.noise_scheduler",description:`<strong>noise_scheduler</strong> (<code>object</code>, <em>optional</em>) &#x2014;
Needed for training to compute noise targets for the diffusion loss. By default, uses the noise scheduler
configuration specified in the model&#x2019;s <code>generation_config</code>.`,name:"noise_scheduler"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.ddpm_batch_multiplier",description:`<strong>ddpm_batch_multiplier</strong> (<code>int</code>, <em>optional</em>, defaults to 4) &#x2014;
For training, number of noise samples to generate per audio token for diffusion loss computation, which can
help stabilize training.`,name:"ddpm_batch_multiplier"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.num_diffusion_steps",description:`<strong>num_diffusion_steps</strong> (<code>int</code>, <em>optional</em>, defaults to 10) &#x2014;
For training, the number of diffusion steps to use. Defaults to 10 if not provided.`,name:"num_diffusion_steps"},{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.sample",description:`<strong>sample</strong> (<code>bool</code>, <em>optional</em>, defaults to <code>True</code>) &#x2014;
Whether to add Gaussian noise to the acoustic latents, as in the original model (&#x3C3;-VAE: the noise
scale is drawn per batch item from N(0, <code>vae_std</code>)). If False, the encoder output is used as is, so the
output is deterministic.`,name:"sample"}],returnDescription:`
<p>A <code>VibeVoiceCausalLMOutputWithPast</code> or a tuple of
<code>torch.Tensor</code> (if <code>return_dict=False</code> is passed or when <code>config.return_dict=False</code>) comprising various
elements depending on the configuration (<a
  href="/docs/transformers/v5.27.0/en/model_doc/vibevoice#transformers.VibeVoiceConfig"
>VibeVoiceConfig</a>) and inputs.</p>
`,returnType:`
<p><code>VibeVoiceCausalLMOutputWithPast</code> or <code>tuple(torch.Tensor)</code></p>
`});var oe=e(ee,4);w(oe,{children:(s,r)=>{var i=de();c(s,i)},$$slots:{default:!0}});var he=e(oe,4);ce(he,{anchor:"transformers.VibeVoiceForConditionalGeneration.forward.example",children:(s,r)=>{var i=Ge(),ge=e(re(i),2);n(ge,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Qcm9jZXNzb3IlMkMlMjBWaWJlVm9pY2VGb3JDb25kaXRpb25hbEdlbmVyYXRpb24lMEElMEFtb2RlbCUyMCUzRCUyMFZpYmVWb2ljZUZvckNvbmRpdGlvbmFsR2VuZXJhdGlvbi5mcm9tX3ByZXRyYWluZWQoJTIydmliZXZvaWNlJTJGVmliZVZvaWNlLTEuNUItaGYlMjIpJTBBJTBBcHJvY2Vzc29yJTIwJTNEJTIwQXV0b1Byb2Nlc3Nvci5mcm9tX3ByZXRyYWluZWQoJTIydmliZXZvaWNlJTJGVmliZVZvaWNlLTEuNUItaGYlMjIpJTBBaW5wdXRzJTIwJTNEJTIwcHJvY2Vzc29yKHRleHQlM0QlMjJIZWxsbyUyQyUyMG15JTIwZG9nJTIwaXMlMjBjdXRlJTIyJTJDJTIwcmV0dXJuX3RlbnNvcnMlM0QlMjJwdCUyMiklMEElMEElMjMlMjBnZW5lcmF0ZSUyMHNwZWVjaCUwQXNwZWVjaCUyMCUzRCUyMG1vZGVsKGlucHV0cyU1QiUyMmlucHV0X2lkcyUyMiU1RCk=",highlighted:`<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoProcessor, VibeVoiceForConditionalGeneration

<span class="hljs-meta">&gt;&gt;&gt; </span>model = VibeVoiceForConditionalGeneration.from_pretrained(<span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>)

<span class="hljs-meta">&gt;&gt;&gt; </span>processor = AutoProcessor.from_pretrained(<span class="hljs-string">&quot;vibevoice/VibeVoice-1.5B-hf&quot;</span>)
<span class="hljs-meta">&gt;&gt;&gt; </span>inputs = processor(text=<span class="hljs-string">&quot;Hello, my dog is cute&quot;</span>, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>)

<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-comment"># generate speech</span>
<span class="hljs-meta">&gt;&gt;&gt; </span>speech = model(inputs[<span class="hljs-string">&quot;input_ids&quot;</span>])`,lang:"python",wrap:!1}),c(s,i)},$$slots:{default:!0}}),l(h);var se=e(h,2),ne=a(se);t(ne,{name:"generate",anchor:"transformers.VibeVoiceForConditionalGeneration.generate",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/generation/utils.py#L2581",parameters:[{name:"inputs",val:": typing.Optional[torch.Tensor] = None"},{name:"generation_config",val:": transformers.generation.configuration_utils.GenerationConfig | None = None"},{name:"logits_processor",val:": transformers.generation.logits_process.LogitsProcessorList | None = None"},{name:"stopping_criteria",val:": transformers.generation.stopping_criteria.StoppingCriteriaList | None = None"},{name:"prefix_allowed_tokens_fn",val:": collections.abc.Callable[[int, torch.Tensor], list[int]] | None = None"},{name:"synced_gpus",val:": bool | None = None"},{name:"assistant_model",val:": typing.Optional[ForwardRef('PreTrainedModel')] = None"},{name:"streamer",val:": typing.Optional[ForwardRef('BaseStreamer')] = None"},{name:"negative_prompt_ids",val:": typing.Optional[torch.Tensor] = None"},{name:"negative_prompt_attention_mask",val:": typing.Optional[torch.Tensor] = None"},{name:"custom_generate",val:": str | collections.abc.Callable | None = None"},{name:"**kwargs",val:""}],parametersDescription:[{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.inputs",description:`<strong>inputs</strong> (<code>torch.Tensor</code> of varying shape depending on the modality, <em>optional</em>) &#x2014;
The sequence used as a prompt for the generation or as model inputs to the encoder. If <code>None</code> the
method initializes it with <code>bos_token_id</code> and a batch size of 1. For decoder-only models <code>inputs</code>
should be in the format of <code>input_ids</code>. For encoder-decoder models <em>inputs</em> can represent any of
<code>input_ids</code>, <code>input_values</code>, <code>input_features</code>, or <code>pixel_values</code>.`,name:"inputs"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.generation_config",description:`<strong>generation_config</strong> (<a href="/docs/transformers/v5.27.0/en/main_classes/text_generation#transformers.GenerationConfig">GenerationConfig</a>, <em>optional</em>) &#x2014;
The generation configuration to be used as base parametrization for the generation call. <code>**kwargs</code>
passed to generate matching the attributes of <code>generation_config</code> will override them. If
<code>generation_config</code> is not provided, the default will be used, which has the following loading
priority: 1) from the <code>generation_config.json</code> model file, if it exists; 2) from the model
configuration. Please note that unspecified parameters will inherit <a href="/docs/transformers/v5.27.0/en/main_classes/text_generation#transformers.GenerationConfig">GenerationConfig</a>&#x2019;s
default values, whose documentation should be checked to parameterize generation.`,name:"generation_config"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.logits_processor",description:`<strong>logits_processor</strong> (<code>LogitsProcessorList</code>, <em>optional</em>) &#x2014;
Custom logits processors that complement the default logits processors built from arguments and
generation config. If a logit processor is passed that is already created with the arguments or a
generation config an error is thrown. This feature is intended for advanced users.`,name:"logits_processor"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.stopping_criteria",description:`<strong>stopping_criteria</strong> (<code>StoppingCriteriaList</code>, <em>optional</em>) &#x2014;
Custom stopping criteria that complements the default stopping criteria built from arguments and a
generation config. If a stopping criteria is passed that is already created with the arguments or a
generation config an error is thrown. If your stopping criteria depends on the <code>scores</code> input, make
sure you pass <code>return_dict_in_generate=True, output_scores=True</code> to <code>generate</code>. This feature is
intended for advanced users.`,name:"stopping_criteria"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.prefix_allowed_tokens_fn",description:`<strong>prefix_allowed_tokens_fn</strong> (<code>Callable[[int, torch.Tensor], list[int]]</code>, <em>optional</em>) &#x2014;
If provided, this function constraints the beam search to allowed tokens only at each step. If not
provided no constraint is applied. This function takes 2 arguments: the batch ID <code>batch_id</code> and
<code>input_ids</code>. It has to return a list with the allowed tokens for the next generation step conditioned
on the batch ID <code>batch_id</code> and the previously generated tokens <code>inputs_ids</code>. This argument is useful
for constrained generation conditioned on the prefix, as described in <a href="https://huggingface.co/papers/2010.00904" rel="nofollow">Autoregressive Entity
Retrieval</a>.`,name:"prefix_allowed_tokens_fn"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.synced_gpus",description:`<strong>synced_gpus</strong> (<code>bool</code>, <em>optional</em>) &#x2014;
Whether to continue running the while loop until max_length. Unless overridden, this flag will be set
to <code>True</code> if using <code>FullyShardedDataParallel</code> or DeepSpeed ZeRO Stage 3 with multiple GPUs to avoid
deadlocking if one GPU finishes generating before other GPUs. Otherwise, defaults to <code>False</code>.`,name:"synced_gpus"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.assistant_model",description:`<strong>assistant_model</strong> (<code>PreTrainedModel</code>, <em>optional</em>) &#x2014;
An assistant model that can be used to accelerate generation. The assistant model must have the exact
same tokenizer. The acceleration is achieved when forecasting candidate tokens with the assistant model
is much faster than running generation with the model you&#x2019;re calling generate from. As such, the
assistant model should be much smaller.`,name:"assistant_model"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.streamer",description:`<strong>streamer</strong> (<code>BaseStreamer</code>, <em>optional</em>) &#x2014;
Streamer object that will be used to stream the generated sequences. Generated tokens are passed
through <code>streamer.put(token_ids)</code> and the streamer is responsible for any further processing.`,name:"streamer"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.negative_prompt_ids",description:`<strong>negative_prompt_ids</strong> (<code>torch.LongTensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
The negative prompt needed for some processors such as CFG. The batch size must match the input batch
size. This is an experimental feature, subject to breaking API changes in future versions.`,name:"negative_prompt_ids"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.negative_prompt_attention_mask",description:`<strong>negative_prompt_attention_mask</strong> (<code>torch.LongTensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
Attention_mask for <code>negative_prompt_ids</code>.`,name:"negative_prompt_attention_mask"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.custom_generate",description:`<strong>custom_generate</strong> (<code>str</code> or <code>Callable</code>, <em>optional</em>) &#x2014;
One of the following:
<ul>
<li><code>str</code> (Hugging Face Hub repository name): runs the custom <code>generate</code> function defined at
<code>custom_generate/generate.py</code> in that repository instead of the standard <code>generate</code> method. The
repository fully replaces the generation logic, and the return type may differ.</li>
<li><code>str</code> (local repository path): same as above but from a local path. Local directories also
require <code>trust_remote_code=True</code> because the local <code>custom_generate/generate.py</code> is executed.</li>
<li><code>Callable</code>: <code>generate</code> will perform the usual input preparation steps, then call the provided callable to
run the decoding loop.
For more information, see <a href="../../generation_strategies#custom-generation-methods">the docs</a>.</li>
</ul>`,name:"custom_generate"},{anchor:"transformers.VibeVoiceForConditionalGeneration.generate.kwargs",description:`<strong>kwargs</strong> (<code>dict[str, Any]</code>, <em>optional</em>) &#x2014;
Ad hoc parametrization of <code>generation_config</code> and/or additional model-specific kwargs that will be
forwarded to the <code>forward</code> function of the model. If the model is an encoder-decoder model, encoder
specific kwargs should not be prefixed and decoder specific kwargs should be prefixed with <em>decoder_</em>.`,name:"kwargs"}],returnDescription:`
<p>A <a
  href="/docs/transformers/v5.27.0/en/main_classes/output#transformers.utils.ModelOutput"
>ModelOutput</a> (if <code>return_dict_in_generate=True</code>
or when <code>config.return_dict_in_generate=True</code>) or a <code>torch.LongTensor</code>.</p>
<p>If the model is <em>not</em> an encoder-decoder model (<code>model.config.is_encoder_decoder=False</code>), the possible
<a
  href="/docs/transformers/v5.27.0/en/main_classes/output#transformers.utils.ModelOutput"
>ModelOutput</a> types are:</p>
<ul>
<li><a
  href="/docs/transformers/v5.27.0/en/internal/generation_utils#transformers.generation.GenerateDecoderOnlyOutput"
>GenerateDecoderOnlyOutput</a>,</li>
<li><a
  href="/docs/transformers/v5.27.0/en/internal/generation_utils#transformers.generation.GenerateBeamDecoderOnlyOutput"
>GenerateBeamDecoderOnlyOutput</a></li>
</ul>
<p>If the model is an encoder-decoder model (<code>model.config.is_encoder_decoder=True</code>), the possible
<a
  href="/docs/transformers/v5.27.0/en/main_classes/output#transformers.utils.ModelOutput"
>ModelOutput</a> types are:</p>
<ul>
<li><a
  href="/docs/transformers/v5.27.0/en/internal/generation_utils#transformers.generation.GenerateEncoderDecoderOutput"
>GenerateEncoderDecoderOutput</a>,</li>
<li><a
  href="/docs/transformers/v5.27.0/en/internal/generation_utils#transformers.generation.GenerateBeamEncoderDecoderOutput"
>GenerateBeamEncoderDecoderOutput</a></li>
</ul>
`,returnType:`
<p><a
  href="/docs/transformers/v5.27.0/en/main_classes/output#transformers.utils.ModelOutput"
>ModelOutput</a> or <code>torch.LongTensor</code></p>
`});var Je=e(ne,4);w(Je,{warning:!0,children:(s,r)=>{var i=ke();d(2),c(s,i)},$$slots:{default:!0}}),l(se),l(u);var te=e(u,2);o(te,{title:"VibeVoiceModel",local:"transformers.VibeVoiceModel",headingTag:"h2"});var J=e(te,2),ae=a(J);t(ae,{name:"class transformers.VibeVoiceModel",anchor:"transformers.VibeVoiceModel",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/modeling_vibevoice.py#L241",parameters:[{name:"config",val:": VibeVoiceConfig"}],parametersDescription:[{anchor:"transformers.VibeVoiceModel.config",description:`<strong>config</strong> (<a href="/docs/transformers/v5.27.0/en/model_doc/vibevoice#transformers.VibeVoiceConfig">VibeVoiceConfig</a>) &#x2014;
Model configuration class with all the parameters of the model. Initializing with a config file does not
load the weights associated with the model, only the configuration. Check out the
<a href="/docs/transformers/v5.27.0/en/main_classes/model#transformers.PreTrainedModel.from_pretrained">from_pretrained()</a> method to load the model weights.`,name:"config"}]});var T=e(ae,8),le=a(T);t(le,{name:"forward",anchor:"transformers.VibeVoiceModel.forward",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/modeling_vibevoice.py#L324",parameters:[{name:"input_ids",val:": LongTensor = None"},{name:"inputs_embeds",val:": typing.Optional[torch.Tensor] = None"},{name:"input_values",val:": typing.Optional[torch.Tensor] = None"},{name:"padding_mask",val:": typing.Optional[torch.BoolTensor] = None"},{name:"sample",val:": bool = True"},{name:"**kwargs",val:": *<class 'transformers.utils.generic.TransformersKwargs'>"}],parametersDescription:[{anchor:"transformers.VibeVoiceModel.forward.input_ids",description:`<strong>input_ids</strong> (<code>torch.LongTensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
Indices of input sequence tokens in the vocabulary. Padding will be ignored by default.
<p>Indices can be obtained using <a href="/docs/transformers/v5.27.0/en/model_doc/auto#transformers.AutoTokenizer">AutoTokenizer</a>. See <a href="/docs/transformers/v5.27.0/en/internal/tokenization_utils#transformers.PreTrainedTokenizerBase.encode">PreTrainedTokenizer.encode()</a> and
<a href="/docs/transformers/v5.27.0/en/internal/tokenization_utils#transformers.PreTrainedTokenizerBase.__call__">PreTrainedTokenizer.<strong>call</strong>()</a> for details.</p>
<p><a href="../glossary#input-ids">What are input IDs?</a></p>`,name:"input_ids"},{anchor:"transformers.VibeVoiceModel.forward.inputs_embeds",description:`<strong>inputs_embeds</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length, hidden_size)</code>, <em>optional</em>) &#x2014;
Optionally, instead of passing <code>input_ids</code> you can choose to directly pass an embedded representation. This
is useful if you want more control over how to convert <code>input_ids</code> indices into associated vectors than the
model&#x2019;s internal embedding lookup matrix.`,name:"inputs_embeds"},{anchor:"transformers.VibeVoiceModel.forward.input_values",description:`<strong>input_values</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, sequence_length)</code>, <em>optional</em>) &#x2014;
Float values of input raw speech waveform. Values can be obtained by loading a <code>.flac</code> or <code>.wav</code> audio file
into an array of type <code>list[float]</code>, a <code>numpy.ndarray</code> or a <code>torch.Tensor</code>, <em>e.g.</em> via the torchcodec library
(<code>pip install torchcodec</code>) or the soundfile library (<code>pip install soundfile</code>).
To prepare the array into <code>input_values</code>, the <a href="/docs/transformers/v5.27.0/en/model_doc/auto#transformers.AutoProcessor">AutoProcessor</a> should be used for padding and conversion
into a tensor of type <code>torch.Tensor</code>. See <code>processor_class.__call__</code> for details.`,name:"input_values"},{anchor:"transformers.VibeVoiceModel.forward.padding_mask",description:`<strong>padding_mask</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, padded_audio_length)</code>) &#x2014;
Padding mask to remove padded parts of audio.`,name:"padding_mask"},{anchor:"transformers.VibeVoiceModel.forward.sample",description:`<strong>sample</strong> (<code>bool</code>, <em>optional</em>, defaults to <code>True</code>) &#x2014;
Whether to add Gaussian noise to the acoustic latents, as in the original model (&#x3C3;-VAE: the noise
scale is drawn per batch item from N(0, <code>vae_std</code>)). If False, the encoder output is used as is, so the
output is deterministic.`,name:"sample"}],returnDescription:`
<p>A <a
  href="/docs/transformers/v5.27.0/en/main_classes/output#transformers.modeling_outputs.BaseModelOutputWithPast"
>BaseModelOutputWithPast</a> or a tuple of
<code>torch.Tensor</code> (if <code>return_dict=False</code> is passed or when <code>config.return_dict=False</code>) comprising various
elements depending on the configuration (<code>None</code>) and inputs.</p>
`,returnType:`
<p><a
  href="/docs/transformers/v5.27.0/en/main_classes/output#transformers.modeling_outputs.BaseModelOutputWithPast"
>BaseModelOutputWithPast</a> or <code>tuple(torch.Tensor)</code></p>
`});var Te=e(le,4);w(Te,{children:(s,r)=>{var i=de();c(s,i)},$$slots:{default:!0}}),d(2),l(T);var U=e(T,2),Ue=a(U);t(Ue,{name:"get_audio_features",anchor:"transformers.VibeVoiceModel.get_audio_features",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/modeling_vibevoice.py#L258",parameters:[{name:"input_values",val:": Tensor"},{name:"padding_mask",val:": Tensor"},{name:"sample",val:": bool = True"},{name:"**kwargs",val:": *<class 'transformers.utils.generic.TransformersKwargs'>"}],parametersDescription:[{anchor:"transformers.VibeVoiceModel.get_audio_features.input_values",description:`<strong>input_values</strong> (<code>torch.Tensor</code>) &#x2014;
Float values of (normalized) audio waveform.`,name:"input_values"},{anchor:"transformers.VibeVoiceModel.get_audio_features.padding_mask",description:`<strong>padding_mask</strong> (<code>torch.Tensor</code> of shape <code>(batch_size, padded_audio_length)</code>) &#x2014;
Padding mask to remove padded parts of audio.`,name:"padding_mask"},{anchor:"transformers.VibeVoiceModel.get_audio_features.sample",description:`<strong>sample</strong> (<code>bool</code>, <em>optional</em>, defaults to <code>True</code>) &#x2014;
Whether to add Gaussian noise to the acoustic latents, as in the original model (&#x3C3;-VAE: the noise
scale is drawn per batch item from N(0, <code>vae_std</code>)). If False, the encoder output is used as is, so the
output is deterministic.`,name:"sample"}],returnDescription:`
<p>A <a
  href="/docs/transformers/v5.27.0/en/main_classes/output#transformers.modeling_outputs.BaseModelOutputWithPooling"
>BaseModelOutputWithPooling</a> or a tuple of
<code>torch.Tensor</code> (if <code>return_dict=False</code> is passed or when <code>config.return_dict=False</code>) comprising various
elements depending on the configuration (<a
  href="/docs/transformers/v5.27.0/en/model_doc/vibevoice#transformers.VibeVoiceConfig"
>VibeVoiceConfig</a>) and inputs.</p>
`,returnType:`
<p><a
  href="/docs/transformers/v5.27.0/en/main_classes/output#transformers.modeling_outputs.BaseModelOutputWithPooling"
>BaseModelOutputWithPooling</a> or <code>tuple(torch.Tensor)</code></p>
`}),d(4),l(U);var ie=e(U,2),we=a(ie);t(we,{name:"get_placeholder_mask",anchor:"transformers.VibeVoiceModel.get_placeholder_mask",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/models/vibevoice/modeling_vibevoice.py#L300",parameters:[{name:"input_ids",val:": LongTensor"},{name:"inputs_embeds",val:": Tensor"},{name:"audio_features",val:": Tensor"}]}),d(2),l(ie),l(J);var je=e(J,2);Ce(je,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/model_doc/vibevoice.md"}),d(2),c(Me,j),Ze()}export{Ne as component};
