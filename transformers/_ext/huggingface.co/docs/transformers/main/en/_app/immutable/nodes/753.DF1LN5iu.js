import"../chunks/DsnmJJEf.js";import{i as K,h as P,C as O,H as o,b as m,a as n,E as $,s as ll}from"../chunks/gt1rH2aQ.js";import{p as al,o as nl,s as l,f as M,a as d,b as tl,c as b,n as sl}from"../chunks/BovLmb3z.js";import{H as i}from"../chunks/qz9MaKcQ.js";const el='{"title":"torchao","local":"torchao","sections":[{"title":"Quantization examples","local":"quantization-examples","sections":[{"title":"H100 GPU","local":"h100-gpu","sections":[],"depth":3},{"title":"A100 GPU","local":"a100-gpu","sections":[],"depth":3},{"title":"Intel XPU","local":"intel-xpu","sections":[],"depth":3},{"title":"CPU","local":"cpu","sections":[],"depth":3},{"title":"Per Module Quantization","local":"per-module-quantization","sections":[{"title":"1. Skip quantization for certain layers","local":"1-skip-quantization-for-certain-layers","sections":[],"depth":4},{"title":"2. Quantizing different layers with different quantization configs (no regex)","local":"2-quantizing-different-layers-with-different-quantization-configs-no-regex","sections":[],"depth":4},{"title":"3. Quantizing different layers with different quantization configs (with regex)","local":"3-quantizing-different-layers-with-different-quantization-configs-with-regex","sections":[],"depth":4}],"depth":3}],"depth":2},{"title":"Serialization","local":"serialization","sections":[],"depth":2},{"title":"Loading quantized models","local":"loading-quantized-models","sections":[],"depth":2},{"title":"Resources","local":"resources","sections":[],"depth":2},{"title":"Issues","local":"issues","sections":[],"depth":2}],"depth":1}';var ol=b('<meta name="hf:doc:metadata"/>'),il=b("<p>Stable Release from the PyTorch index</p> <!>",1),y=b("<!> <!>",1),pl=b('<blockquote class="tip"><p>CPU int4 weight-only quantization requires torchao version 0.15.0 or later.</p></blockquote> <!>',1),cl=b(`<p></p> <!> <!> <p><a href="https://colab.research.google.com/github/huggingface/notebooks/blob/main/transformers_doc/en/quantization/torchao.ipynb" rel="nofollow"><img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open In Colab: Torchao Demo"/></a></p> <p><a href="https://github.com/pytorch/ao" rel="nofollow">torchao</a> is a PyTorch architecture optimization library with support for custom high performance data types, quantization, and sparsity. It is composable with native PyTorch features such as <a href="https://pytorch.org/tutorials/intermediate/torch_compile_tutorial.html" rel="nofollow">torch.compile</a> for even faster inference and training.</p> <p>See the table below for additional torchao features.</p> <table><thead><tr><th>Feature</th><th>Description</th></tr></thead><tbody><tr><td><strong>Quantization Aware Training (QAT)</strong></td><td>Train quantized models with minimal accuracy loss (see <a href="https://github.com/pytorch/ao/blob/main/torchao/quantization/qat/README.md" rel="nofollow">QAT README</a>)</td></tr><tr><td><strong>Float8 Training</strong></td><td>High-throughput training with float8 formats (see <a href="https://github.com/pytorch/torchtitan/blob/main/torchtitan/quantization/README.md" rel="nofollow">torchtitan</a> and <a href="https://huggingface.co/docs/accelerate/usage_guides/low_precision_training#configuring-torchao" rel="nofollow">Accelerate</a> docs)</td></tr><tr><td><strong>Sparsity Support</strong></td><td>Semi-structured (2:4) sparsity for faster inference (see <a href="https://pytorch.org/blog/accelerating-neural-network-training/" rel="nofollow">Accelerating Neural Network Training with Semi-Structured (2:4) Sparsity</a> blog post)</td></tr><tr><td><strong>Optimizer Quantization</strong></td><td>Reduce optimizer state memory with 4 and 8-bit variants of Adam</td></tr><tr><td><strong>KV Cache Quantization</strong></td><td>Enables long context inference with lower memory</td></tr><tr><td><strong>Custom Kernels Support</strong></td><td>use your own <code>torch.compile</code> compatible ops</td></tr><tr><td><strong>FSDP2</strong></td><td>Composable with FSDP2 for training</td></tr></tbody></table> <blockquote class="tip"><p>Refer to the torchao <a href="https://github.com/pytorch/ao#torchao-pytorch-architecture-optimization" rel="nofollow">README.md</a> for more details about the library.</p></blockquote> <p>torchao supports the <a href="https://github.com/pytorch/ao/blob/main/torchao/quantization/README.md" rel="nofollow">quantization techniques</a> below.</p> <ul><li>A16W8 Float8 Dynamic Quantization</li> <li>A16W8 Float8 WeightOnly Quantization</li> <li>A8W8 Int8 Dynamic Quantization</li> <li>A16W8 Int8 Weight Only Quantization</li> <li>A16W4 Int4 Weight Only Quantization</li> <li>A16W4 Int4 Weight Only Quantization + 2:4 Sparsity</li> <li>Autoquantization</li></ul> <p>torchao also supports module level configuration by specifying a dictionary from fully qualified name of module and its corresponding quantization config. This allows skip quantizing certain layers and using different quantization config for different modules.</p> <p>Check the table below to see if your hardware is compatible.</p> <table><thead><tr><th>Component</th><th>Compatibility</th></tr></thead><tbody><tr><td>CUDA Versions</td><td>✅ cu118, cu126, cu128</td></tr><tr><td>XPU Versions</td><td>✅ pytorch2.8</td></tr><tr><td>CPU</td><td>✅ change <code>device_map="cpu"</code> (see examples below)</td></tr></tbody></table> <p>Install torchao from PyPi or the PyTorch index with the following commands.</p> <!> <p>torchao >= 0.15.0 is required. The string-based API (e.g., <code>TorchAoConfig("int4_weight_only")</code>) has been removed — use <code>AOBaseConfig</code> objects instead (see examples below).</p> <!> <p>TorchAO provides a variety of quantization configurations. Each configuration can be further customized with parameters such as <code>group_size</code>, <code>scheme</code>, and <code>layout</code> to optimize for specific hardware and model architectures.</p> <p>For a complete list of available configurations, see the <a href="https://github.com/pytorch/ao/blob/main/torchao/quantization/quant_api.py" rel="nofollow">quantization API documentation</a>.</p> <p>You can manually choose the quantization types and settings or automatically select the quantization types.</p> <p>Create a <a href="/docs/transformers/main/en/main_classes/quantization#transformers.TorchAoConfig">TorchAoConfig</a> and specify the quantization type and <code>group_size</code> of the weights to quantize (for int8 weight only and int4 weight only). Set the <code>cache_implementation</code> to <code>"static"</code> to automatically <a href="https://pytorch.org/tutorials/intermediate/torch_compile_tutorial.html" rel="nofollow">torch.compile</a> the forward method.</p> <p>We’ll show examples for recommended quantization methods based on hardwares, e.g. A100 GPU, H100 GPU, CPU.</p> <blockquote class="warning"><p>torchao automatically compiles the model during the first inference if we set <code>cache_implementation="static"</code>. The model is recompiled every time batch size or <code>max_new_tokens</code> is modified. Pass <code>disable_compile=True</code> in <a href="/docs/transformers/main/en/main_classes/text_generation#transformers.GenerationMixin.generate">generate()</a> to quantize without compilation.</p></blockquote> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <p>With <code>FqnToConfig</code> we can specify a default configuration for all layers while skipping quantization for certain layers.</p> <!> <!> <!> <!> <p>We can also use regex to specify the config for all modules that has <code>module_fqn</code> that
matches the regex, all regex should start with <code>re:</code>, for example <code>re:layers\\..*\\.gate_proj</code> will
match all layers like <code>layers.0.gate_proj</code>. See <a href="https://github.com/pytorch/ao/blob/2fe0ca0899c730c528efdbec8886feaa38879f39/torchao/quantization/quant_api.py#L2392" rel="nofollow">here</a> for docs.</p> <!> <!> <p>Saving the quantized model with <code>save_pretrained</code> (in <a href="https://huggingface.co/docs/safetensors/en/index" rel="nofollow">safetensors</a> format) is only supported for torchao >= v0.15. For any version below, it is only possible to manually save as unsafe <code>.bin</code> checkpoints with <a href="https://docs.pytorch.org/docs/stable/generated/torch.save.html" rel="nofollow">torch.save</a>.</p> <!> <!> <p>Loading a quantized model depends on the quantization scheme. For quantization schemes, like int8 and float8, you can quantize the model on any device and also load it on any device. The example below demonstrates quantizing a model on the CPU and then loading it on CUDA or XPU.</p> <!> <p>For int4, the model can only be loaded on the same device it was quantized on because the layout is specific to the device. The example below demonstrates quantizing and loading a model on the CPU.</p> <!> <!> <p>For a better sense of expected performance, view the <a href="https://github.com/pytorch/ao/tree/main/torchao/quantization#benchmarks" rel="nofollow">benchmarks</a> for various models with CUDA and XPU backends. You can also run the code below to benchmark a model yourself.</p> <!> <blockquote class="tip"><p>For best performance, you can use recommended settings by calling <code>torchao.quantization.utils.recommended_inductor_config_setter()</code></p></blockquote> <p>Refer to <a href="https://github.com/pytorch/ao/tree/main/torchao/quantization#other-available-quantization-techniques" rel="nofollow">Other Available Quantization Techniques</a> for more examples and documentation.</p> <!> <p>If you encounter any issues with the Transformers integration, please open an issue on the <a href="https://github.com/huggingface/transformers/issues" rel="nofollow">Transformers</a> repository. For issues directly related to torchao, please open an issue on the <a href="https://github.com/pytorch/ao/issues" rel="nofollow">torchao</a> repository.</p> <!> <p></p>`,1);function yl(x,A){al(A,!1),nl(()=>{new URLSearchParams(window.location.search).get("fw")}),K();var J=cl();P("1q5ej5h",e=>{var r=ol();ll(r,"content",el),d(e,r)});var U=l(M(J),2);O(U,{containerStyle:"float: inline-end; margin-inline-start: 10px; display: inline-flex; position: relative; z-index: 10;"});var T=l(U,2);o(T,{title:"torchao",local:"torchao",headingTag:"h1"});var j=l(T,24);m(j,{id:"install torchao",options:["PyPi","PyTorch Index"],children:(e,r)=>{var t=y(),s=M(t);i(s,{id:"install torchao",option:"PyPi",children:(a,c)=>{n(a,{code:"JTIzJTIwVXBkYXRpbmclMjAlRjAlOUYlQTQlOTclMjBUcmFuc2Zvcm1lcnMlMjB0byUyMHRoZSUyMGxhdGVzdCUyMHZlcnNpb24lMkMlMjBhcyUyMHRoZSUyMGV4YW1wbGUlMjBzY3JpcHQlMjBiZWxvdyUyMHVzZXMlMjB0aGUlMjBuZXclMjBhdXRvJTIwY29tcGlsYXRpb24lMEElMjMlMjBTdGFibGUlMjByZWxlYXNlJTIwZnJvbSUyMFB5cGklMjB3aGljaCUyMHdpbGwlMjBkZWZhdWx0JTIwdG8lMjBDVURBJTIwMTIuNiUwQXBpcCUyMGluc3RhbGwlMjAtLXVwZ3JhZGUlMjB0b3JjaGFvJTIwdHJhbnNmb3JtZXJz",highlighted:`<span class="hljs-comment"># Updating 🤗 Transformers to the latest version, as the example script below uses the new auto compilation</span>
<span class="hljs-comment"># Stable release from Pypi which will default to CUDA 12.6</span>
pip install --upgrade torchao transformers`,lang:"bash",wrap:!1})},$$slots:{default:!0}});var p=l(s,2);i(p,{id:"install torchao",option:"PyTorch Index",children:(a,c)=>{var u=il(),h=l(M(u),2);n(h,{code:"cGlwJTIwaW5zdGFsbCUyMHRvcmNoYW8lMjAtLWluZGV4LXVybCUyMGh0dHBzJTNBJTJGJTJGZG93bmxvYWQucHl0b3JjaC5vcmclMkZ3aGwlMkZjdTEyNiUyMCUyMyUyMG9wdGlvbnMlMjBhcmUlMjBjcHUlMkZjdTExOCUyRmN1MTI2JTJGY3UxMjg=",highlighted:'pip install torchao --index-url https://download.pytorch.org/whl/cu126 <span class="hljs-comment"># options are cpu/cu118/cu126/cu128</span>',lang:"bash",wrap:!1}),d(a,u)},$$slots:{default:!0}}),d(e,t)},$$slots:{default:!0}});var w=l(j,4);o(w,{title:"Quantization examples",local:"quantization-examples",headingTag:"h2"});var Z=l(w,14);o(Z,{title:"H100 GPU",local:"h100-gpu",headingTag:"h3"});var W=l(Z,2);m(W,{id:"examples-H100-GPU",options:["float8-dynamic-and-weight-only","int4-weight-only"],children:(e,r)=>{var t=y(),s=M(t);i(s,{id:"examples-H100-GPU",option:"float8-dynamic-and-weight-only",children:(a,c)=>{n(a,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEZsb2F0OER5bmFtaWNBY3RpdmF0aW9uRmxvYXQ4V2VpZ2h0Q29uZmlnJTJDJTIwRmxvYXQ4V2VpZ2h0T25seUNvbmZpZyUwQSUwQXF1YW50X2NvbmZpZyUyMCUzRCUyMEZsb2F0OER5bmFtaWNBY3RpdmF0aW9uRmxvYXQ4V2VpZ2h0Q29uZmlnKCklMEElMjMlMjBvciUyMGZsb2F0OCUyMHdlaWdodCUyMG9ubHklMjBxdWFudGl6YXRpb24lMEElMjMlMjBxdWFudF9jb25maWclMjAlM0QlMjBGbG9hdDhXZWlnaHRPbmx5Q29uZmlnKCklMEFxdWFudGl6YXRpb25fY29uZmlnJTIwJTNEJTIwVG9yY2hBb0NvbmZpZyhxdWFudF90eXBlJTNEcXVhbnRfY29uZmlnKSUwQSUwQSUyMyUyMExvYWQlMjBhbmQlMjBxdWFudGl6ZSUyMHRoZSUyMG1vZGVsJTBBcXVhbnRpemVkX21vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUwQSUyMCUyMCUyMCUyMCUyMm1ldGEtbGxhbWElMkZMbGFtYS0zLjEtOEItSW5zdHJ1Y3QlMjIlMkMlMEElMjAlMjAlMjAlMjBkdHlwZSUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBkZXZpY2VfbWFwJTNEJTIyYXV0byUyMiUyQyUwQSUyMCUyMCUyMCUyMHF1YW50aXphdGlvbl9jb25maWclM0RxdWFudGl6YXRpb25fY29uZmlnJTBBKSUwQSUwQXRva2VuaXplciUyMCUzRCUyMEF1dG9Ub2tlbml6ZXIuZnJvbV9wcmV0cmFpbmVkKCUyMm1ldGEtbGxhbWElMkZMbGFtYS0zLjEtOEItSW5zdHJ1Y3QlMjIpJTBBaW5wdXRfdGV4dCUyMCUzRCUyMCUyMldoYXQlMjBhcmUlMjB3ZSUyMGhhdmluZyUyMGZvciUyMGRpbm5lciUzRiUyMiUwQWlucHV0X2lkcyUyMCUzRCUyMHRva2VuaXplcihpbnB1dF90ZXh0JTJDJTIwcmV0dXJuX3RlbnNvcnMlM0QlMjJwdCUyMikudG8ocXVhbnRpemVkX21vZGVsLmRldmljZSUyQyUyMHF1YW50aXplZF9tb2RlbC5kdHlwZSklMEElMEElMjMlMjBhdXRvLWNvbXBpbGUlMjB0aGUlMjBxdWFudGl6ZWQlMjBtb2RlbCUyMHdpdGglMjAlNjBjYWNoZV9pbXBsZW1lbnRhdGlvbiUzRCUyMnN0YXRpYyUyMiU2MCUyMHRvJTIwZ2V0JTIwc3BlZWQlMjB1cCUwQW91dHB1dCUyMCUzRCUyMHF1YW50aXplZF9tb2RlbC5nZW5lcmF0ZSgqKmlucHV0X2lkcyUyQyUyMG1heF9uZXdfdG9rZW5zJTNEMTAlMkMlMjBjYWNoZV9pbXBsZW1lbnRhdGlvbiUzRCUyMnN0YXRpYyUyMiklMEFwcmludCh0b2tlbml6ZXIuZGVjb2RlKG91dHB1dCU1QjAlNUQlMkMlMjBza2lwX3NwZWNpYWxfdG9rZW5zJTNEVHJ1ZSkp",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> Float8DynamicActivationFloat8WeightConfig, Float8WeightOnlyConfig

quant_config = Float8DynamicActivationFloat8WeightConfig()
<span class="hljs-comment"># or float8 weight only quantization</span>
<span class="hljs-comment"># quant_config = Float8WeightOnlyConfig()</span>
quantization_config = TorchAoConfig(quant_type=quant_config)

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
    quantization_config=quantization_config
)

tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(quantized_model.device, quantized_model.dtype)

<span class="hljs-comment"># auto-compile the quantized model with \`cache_implementation=&quot;static&quot;\` to get speed up</span>
output = quantized_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))`,lang:"py",wrap:!1})},$$slots:{default:!0}});var p=l(s,2);i(p,{id:"examples-H100-GPU",option:"int4-weight-only",children:(a,c)=>{n(a,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEdlbWxpdGVVSW50WFdlaWdodE9ubHlDb25maWclMEElMEElMjMlMjBXZSUyMGludGVncmF0ZWQlMjB3aXRoJTIwZ2VtbGl0ZSUyQyUyMHdoaWNoJTIwb3B0aW1pemVzJTIwZm9yJTIwYmF0Y2glMjBzaXplJTIwTiUyMG9uJTIwQTEwMCUyMGFuZCUyMEgxMDAlMEFxdWFudF9jb25maWclMjAlM0QlMjBHZW1saXRlVUludFhXZWlnaHRPbmx5Q29uZmlnKGdyb3VwX3NpemUlM0QxMjgpJTBBcXVhbnRpemF0aW9uX2NvbmZpZyUyMCUzRCUyMFRvcmNoQW9Db25maWcocXVhbnRfdHlwZSUzRHF1YW50X2NvbmZpZyklMEElMEElMjMlMjBMb2FkJTIwYW5kJTIwcXVhbnRpemUlMjB0aGUlMjBtb2RlbCUwQXF1YW50aXplZF9tb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjAlMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4xLThCLUluc3RydWN0JTIyJTJDJTBBJTIwJTIwJTIwJTIwZHR5cGUlM0QlMjJhdXRvJTIyJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBxdWFudGl6YXRpb25fY29uZmlnJTNEcXVhbnRpemF0aW9uX2NvbmZpZyUwQSklMEElMEF0b2tlbml6ZXIlMjAlM0QlMjBBdXRvVG9rZW5pemVyLmZyb21fcHJldHJhaW5lZCglMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4xLThCLUluc3RydWN0JTIyKSUwQWlucHV0X3RleHQlMjAlM0QlMjAlMjJXaGF0JTIwYXJlJTIwd2UlMjBoYXZpbmclMjBmb3IlMjBkaW5uZXIlM0YlMjIlMEFpbnB1dF9pZHMlMjAlM0QlMjB0b2tlbml6ZXIoaW5wdXRfdGV4dCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpLnRvKHF1YW50aXplZF9tb2RlbC5kZXZpY2UlMkMlMjBxdWFudGl6ZWRfbW9kZWwuZHR5cGUpJTBBJTBBJTIzJTIwYXV0by1jb21waWxlJTIwdGhlJTIwcXVhbnRpemVkJTIwbW9kZWwlMjB3aXRoJTIwJTYwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIlNjAlMjB0byUyMGdldCUyMHNwZWVkJTIwdXAlMEFvdXRwdXQlMjAlM0QlMjBxdWFudGl6ZWRfbW9kZWwuZ2VuZXJhdGUoKippbnB1dF9pZHMlMkMlMjBtYXhfbmV3X3Rva2VucyUzRDEwJTJDJTIwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIpJTBBcHJpbnQodG9rZW5pemVyLmRlY29kZShvdXRwdXQlNUIwJTVEJTJDJTIwc2tpcF9zcGVjaWFsX3Rva2VucyUzRFRydWUpKQ==",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> GemliteUIntXWeightOnlyConfig

<span class="hljs-comment"># We integrated with gemlite, which optimizes for batch size N on A100 and H100</span>
quant_config = GemliteUIntXWeightOnlyConfig(group_size=<span class="hljs-number">128</span>)
quantization_config = TorchAoConfig(quant_type=quant_config)

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
    quantization_config=quantization_config
)

tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(quantized_model.device, quantized_model.dtype)

<span class="hljs-comment"># auto-compile the quantized model with \`cache_implementation=&quot;static&quot;\` to get speed up</span>
output = quantized_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))`,lang:"py",wrap:!1})},$$slots:{default:!0}}),d(e,t)},$$slots:{default:!0}});var G=l(W,2);o(G,{title:"A100 GPU",local:"a100-gpu",headingTag:"h3"});var g=l(G,2);m(g,{id:"examples-A100-GPU",options:["int8-dynamic-and-weight-only","int4-weight-only"],children:(e,r)=>{var t=y(),s=M(t);i(s,{id:"examples-A100-GPU",option:"int8-dynamic-and-weight-only",children:(a,c)=>{n(a,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEludDhEeW5hbWljQWN0aXZhdGlvbkludDhXZWlnaHRDb25maWclMkMlMjBJbnQ4V2VpZ2h0T25seUNvbmZpZyUwQSUwQXF1YW50X2NvbmZpZyUyMCUzRCUyMEludDhEeW5hbWljQWN0aXZhdGlvbkludDhXZWlnaHRDb25maWcoKSUwQSUyMyUyMG9yJTIwaW50OCUyMHdlaWdodCUyMG9ubHklMjBxdWFudGl6YXRpb24lMEElMjMlMjBxdWFudF9jb25maWclMjAlM0QlMjBJbnQ4V2VpZ2h0T25seUNvbmZpZygpJTBBcXVhbnRpemF0aW9uX2NvbmZpZyUyMCUzRCUyMFRvcmNoQW9Db25maWcocXVhbnRfdHlwZSUzRHF1YW50X2NvbmZpZyklMEElMEElMjMlMjBMb2FkJTIwYW5kJTIwcXVhbnRpemUlMjB0aGUlMjBtb2RlbCUwQXF1YW50aXplZF9tb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjAlMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4xLThCLUluc3RydWN0JTIyJTJDJTBBJTIwJTIwJTIwJTIwZHR5cGUlM0QlMjJhdXRvJTIyJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBxdWFudGl6YXRpb25fY29uZmlnJTNEcXVhbnRpemF0aW9uX2NvbmZpZyUwQSklMEElMEF0b2tlbml6ZXIlMjAlM0QlMjBBdXRvVG9rZW5pemVyLmZyb21fcHJldHJhaW5lZCglMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4xLThCLUluc3RydWN0JTIyKSUwQWlucHV0X3RleHQlMjAlM0QlMjAlMjJXaGF0JTIwYXJlJTIwd2UlMjBoYXZpbmclMjBmb3IlMjBkaW5uZXIlM0YlMjIlMEFpbnB1dF9pZHMlMjAlM0QlMjB0b2tlbml6ZXIoaW5wdXRfdGV4dCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpLnRvKHF1YW50aXplZF9tb2RlbC5kZXZpY2UlMkMlMjBxdWFudGl6ZWRfbW9kZWwuZHR5cGUpJTBBJTBBJTIzJTIwYXV0by1jb21waWxlJTIwdGhlJTIwcXVhbnRpemVkJTIwbW9kZWwlMjB3aXRoJTIwJTYwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIlNjAlMjB0byUyMGdldCUyMHNwZWVkJTIwdXAlMEFvdXRwdXQlMjAlM0QlMjBxdWFudGl6ZWRfbW9kZWwuZ2VuZXJhdGUoKippbnB1dF9pZHMlMkMlMjBtYXhfbmV3X3Rva2VucyUzRDEwJTJDJTIwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIpJTBBcHJpbnQodG9rZW5pemVyLmRlY29kZShvdXRwdXQlNUIwJTVEJTJDJTIwc2tpcF9zcGVjaWFsX3Rva2VucyUzRFRydWUpKQ==",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> Int8DynamicActivationInt8WeightConfig, Int8WeightOnlyConfig

quant_config = Int8DynamicActivationInt8WeightConfig()
<span class="hljs-comment"># or int8 weight only quantization</span>
<span class="hljs-comment"># quant_config = Int8WeightOnlyConfig()</span>
quantization_config = TorchAoConfig(quant_type=quant_config)

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
    quantization_config=quantization_config
)

tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(quantized_model.device, quantized_model.dtype)

<span class="hljs-comment"># auto-compile the quantized model with \`cache_implementation=&quot;static&quot;\` to get speed up</span>
output = quantized_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))`,lang:"py",wrap:!1})},$$slots:{default:!0}});var p=l(s,2);i(p,{id:"examples-A100-GPU",option:"int4-weight-only",children:(a,c)=>{n(a,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEdlbWxpdGVVSW50WFdlaWdodE9ubHlDb25maWclMkMlMjBJbnQ0V2VpZ2h0T25seUNvbmZpZyUwQSUwQSUyMyUyMEZvciUyMGJhdGNoJTIwc2l6ZSUyME4lMkMlMjB3ZSUyMHJlY29tbWVuZCUyMGdlbWxpdGUlMkMlMjB3aGljaCUyMG1heSUyMHJlcXVpcmUlMjBhdXRvdHVuaW5nJTBBJTIzJTIwZGVmYXVsdCUyMGlzJTIwNCUyMGJpdCUyQyUyMDglMjBiaXQlMjBpcyUyMGFsc28lMjBzdXBwb3J0ZWQlMjBieSUyMHBhc3NpbmclMjAlNjBiaXRfd2lkdGglM0Q4JTYwJTBBcXVhbnRfY29uZmlnJTIwJTNEJTIwR2VtbGl0ZVVJbnRYV2VpZ2h0T25seUNvbmZpZyhncm91cF9zaXplJTNEMTI4KSUwQSUwQSUyMyUyMEZvciUyMGJhdGNoJTIwc2l6ZSUyMDElMkMlMjB3ZSUyMGFsc28lMjBoYXZlJTIwY3VzdG9tJTIwdGlueWdlbW0lMjBrZXJuZWwlMjB0aGF0J3MlMjBvbmx5JTIwb3B0aW1pemVkJTIwZm9yJTIwdGhpcyUwQSUyMyUyMFdlJTIwY2FuJTIwc2V0JTIwJTYwdXNlX2hxcSU2MCUyMHRvJTIwJTYwVHJ1ZSU2MCUyMGZvciUyMGJldHRlciUyMGFjY3VyYWN5JTBBJTIzJTIwcXVhbnRfY29uZmlnJTIwJTNEJTIwSW50NFdlaWdodE9ubHlDb25maWcoZ3JvdXBfc2l6ZSUzRDEyOCUyQyUyMHVzZV9ocXElM0RUcnVlKSUwQSUwQXF1YW50aXphdGlvbl9jb25maWclMjAlM0QlMjBUb3JjaEFvQ29uZmlnKHF1YW50X3R5cGUlM0RxdWFudF9jb25maWcpJTBBJTBBJTIzJTIwTG9hZCUyMGFuZCUyMHF1YW50aXplJTIwdGhlJTIwbW9kZWwlMEFxdWFudGl6ZWRfbW9kZWwlMjAlM0QlMjBBdXRvTW9kZWxGb3JDYXVzYWxMTS5mcm9tX3ByZXRyYWluZWQoJTBBJTIwJTIwJTIwJTIwJTIybWV0YS1sbGFtYSUyRkxsYW1hLTMuMS04Qi1JbnN0cnVjdCUyMiUyQyUwQSUyMCUyMCUyMCUyMGR0eXBlJTNEJTIyYXV0byUyMiUyQyUwQSUyMCUyMCUyMCUyMGRldmljZV9tYXAlM0QlMjJhdXRvJTIyJTJDJTBBJTIwJTIwJTIwJTIwcXVhbnRpemF0aW9uX2NvbmZpZyUzRHF1YW50aXphdGlvbl9jb25maWclMEEpJTBBJTBBdG9rZW5pemVyJTIwJTNEJTIwQXV0b1Rva2VuaXplci5mcm9tX3ByZXRyYWluZWQoJTIybWV0YS1sbGFtYSUyRkxsYW1hLTMuMS04Qi1JbnN0cnVjdCUyMiklMEFpbnB1dF90ZXh0JTIwJTNEJTIwJTIyV2hhdCUyMGFyZSUyMHdlJTIwaGF2aW5nJTIwZm9yJTIwZGlubmVyJTNGJTIyJTBBaW5wdXRfaWRzJTIwJTNEJTIwdG9rZW5pemVyKGlucHV0X3RleHQlMkMlMjByZXR1cm5fdGVuc29ycyUzRCUyMnB0JTIyKS50byhxdWFudGl6ZWRfbW9kZWwuZGV2aWNlJTJDJTIwcXVhbnRpemVkX21vZGVsLmR0eXBlKSUwQSUwQSUyMyUyMGF1dG8tY29tcGlsZSUyMHRoZSUyMHF1YW50aXplZCUyMG1vZGVsJTIwd2l0aCUyMCU2MGNhY2hlX2ltcGxlbWVudGF0aW9uJTNEJTIyc3RhdGljJTIyJTYwJTIwdG8lMjBnZXQlMjBzcGVlZCUyMHVwJTBBb3V0cHV0JTIwJTNEJTIwcXVhbnRpemVkX21vZGVsLmdlbmVyYXRlKCoqaW5wdXRfaWRzJTJDJTIwbWF4X25ld190b2tlbnMlM0QxMCUyQyUyMGNhY2hlX2ltcGxlbWVudGF0aW9uJTNEJTIyc3RhdGljJTIyKSUwQXByaW50KHRva2VuaXplci5kZWNvZGUob3V0cHV0JTVCMCU1RCUyQyUyMHNraXBfc3BlY2lhbF90b2tlbnMlM0RUcnVlKSk=",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> GemliteUIntXWeightOnlyConfig, Int4WeightOnlyConfig

<span class="hljs-comment"># For batch size N, we recommend gemlite, which may require autotuning</span>
<span class="hljs-comment"># default is 4 bit, 8 bit is also supported by passing \`bit_width=8\`</span>
quant_config = GemliteUIntXWeightOnlyConfig(group_size=<span class="hljs-number">128</span>)

<span class="hljs-comment"># For batch size 1, we also have custom tinygemm kernel that&#x27;s only optimized for this</span>
<span class="hljs-comment"># We can set \`use_hqq\` to \`True\` for better accuracy</span>
<span class="hljs-comment"># quant_config = Int4WeightOnlyConfig(group_size=128, use_hqq=True)</span>

quantization_config = TorchAoConfig(quant_type=quant_config)

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
    quantization_config=quantization_config
)

tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(quantized_model.device, quantized_model.dtype)

<span class="hljs-comment"># auto-compile the quantized model with \`cache_implementation=&quot;static&quot;\` to get speed up</span>
output = quantized_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))`,lang:"py",wrap:!1})},$$slots:{default:!0}}),d(e,t)},$$slots:{default:!0}});var X=l(g,2);o(X,{title:"Intel XPU",local:"intel-xpu",headingTag:"h3"});var I=l(X,2);m(I,{id:"examples-Intel-XPU",options:["int8-dynamic-and-weight-only","int4-weight-only"],children:(e,r)=>{var t=y(),s=M(t);i(s,{id:"examples-Intel-XPU",option:"int8-dynamic-and-weight-only",children:(a,c)=>{n(a,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEludDhEeW5hbWljQWN0aXZhdGlvbkludDhXZWlnaHRDb25maWclMkMlMjBJbnQ4V2VpZ2h0T25seUNvbmZpZyUwQSUwQXF1YW50X2NvbmZpZyUyMCUzRCUyMEludDhEeW5hbWljQWN0aXZhdGlvbkludDhXZWlnaHRDb25maWcoKSUwQSUyMyUyMG9yJTIwaW50OCUyMHdlaWdodCUyMG9ubHklMjBxdWFudGl6YXRpb24lMEElMjMlMjBxdWFudF9jb25maWclMjAlM0QlMjBJbnQ4V2VpZ2h0T25seUNvbmZpZygpJTBBcXVhbnRpemF0aW9uX2NvbmZpZyUyMCUzRCUyMFRvcmNoQW9Db25maWcocXVhbnRfdHlwZSUzRHF1YW50X2NvbmZpZyklMEElMEElMjMlMjBMb2FkJTIwYW5kJTIwcXVhbnRpemUlMjB0aGUlMjBtb2RlbCUwQXF1YW50aXplZF9tb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjAlMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4xLThCLUluc3RydWN0JTIyJTJDJTBBJTIwJTIwJTIwJTIwZHR5cGUlM0QlMjJhdXRvJTIyJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBxdWFudGl6YXRpb25fY29uZmlnJTNEcXVhbnRpemF0aW9uX2NvbmZpZyUwQSklMEElMEF0b2tlbml6ZXIlMjAlM0QlMjBBdXRvVG9rZW5pemVyLmZyb21fcHJldHJhaW5lZCglMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4xLThCLUluc3RydWN0JTIyKSUwQWlucHV0X3RleHQlMjAlM0QlMjAlMjJXaGF0JTIwYXJlJTIwd2UlMjBoYXZpbmclMjBmb3IlMjBkaW5uZXIlM0YlMjIlMEFpbnB1dF9pZHMlMjAlM0QlMjB0b2tlbml6ZXIoaW5wdXRfdGV4dCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpLnRvKHF1YW50aXplZF9tb2RlbC5kZXZpY2UlMkMlMjBxdWFudGl6ZWRfbW9kZWwuZHR5cGUpJTBBJTBBJTIzJTIwYXV0by1jb21waWxlJTIwdGhlJTIwcXVhbnRpemVkJTIwbW9kZWwlMjB3aXRoJTIwJTYwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIlNjAlMjB0byUyMGdldCUyMHNwZWVkJTIwdXAlMEFvdXRwdXQlMjAlM0QlMjBxdWFudGl6ZWRfbW9kZWwuZ2VuZXJhdGUoKippbnB1dF9pZHMlMkMlMjBtYXhfbmV3X3Rva2VucyUzRDEwJTJDJTIwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIpJTBBcHJpbnQodG9rZW5pemVyLmRlY29kZShvdXRwdXQlNUIwJTVEJTJDJTIwc2tpcF9zcGVjaWFsX3Rva2VucyUzRFRydWUpKQ==",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> Int8DynamicActivationInt8WeightConfig, Int8WeightOnlyConfig

quant_config = Int8DynamicActivationInt8WeightConfig()
<span class="hljs-comment"># or int8 weight only quantization</span>
<span class="hljs-comment"># quant_config = Int8WeightOnlyConfig()</span>
quantization_config = TorchAoConfig(quant_type=quant_config)

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
    quantization_config=quantization_config
)

tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(quantized_model.device, quantized_model.dtype)

<span class="hljs-comment"># auto-compile the quantized model with \`cache_implementation=&quot;static&quot;\` to get speed up</span>
output = quantized_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))`,lang:"py",wrap:!1})},$$slots:{default:!0}});var p=l(s,2);i(p,{id:"examples-Intel-XPU",option:"int4-weight-only",children:(a,c)=>{n(a,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEludDRXZWlnaHRPbmx5Q29uZmlnJTBBJTBBJTBBcXVhbnRfY29uZmlnJTIwJTNEJTIwSW50NFdlaWdodE9ubHlDb25maWcoZ3JvdXBfc2l6ZSUzRDEyOCUyQyUyMGludDRfcGFja2luZ19mb3JtYXQlM0QlMjJwbGFpbl9pbnQzMiUyMiklMEFxdWFudGl6YXRpb25fY29uZmlnJTIwJTNEJTIwVG9yY2hBb0NvbmZpZyhxdWFudF90eXBlJTNEcXVhbnRfY29uZmlnKSUwQSUwQSUyMyUyMExvYWQlMjBhbmQlMjBxdWFudGl6ZSUyMHRoZSUyMG1vZGVsJTBBcXVhbnRpemVkX21vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUwQSUyMCUyMCUyMCUyMCUyMm1ldGEtbGxhbWElMkZMbGFtYS0zLjEtOEItSW5zdHJ1Y3QlMjIlMkMlMEElMjAlMjAlMjAlMjBkdHlwZSUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBkZXZpY2VfbWFwJTNEJTIyYXV0byUyMiUyQyUwQSUyMCUyMCUyMCUyMHF1YW50aXphdGlvbl9jb25maWclM0RxdWFudGl6YXRpb25fY29uZmlnJTBBKSUwQSUwQXRva2VuaXplciUyMCUzRCUyMEF1dG9Ub2tlbml6ZXIuZnJvbV9wcmV0cmFpbmVkKCUyMm1ldGEtbGxhbWElMkZMbGFtYS0zLjEtOEItSW5zdHJ1Y3QlMjIpJTBBaW5wdXRfdGV4dCUyMCUzRCUyMCUyMldoYXQlMjBhcmUlMjB3ZSUyMGhhdmluZyUyMGZvciUyMGRpbm5lciUzRiUyMiUwQWlucHV0X2lkcyUyMCUzRCUyMHRva2VuaXplcihpbnB1dF90ZXh0JTJDJTIwcmV0dXJuX3RlbnNvcnMlM0QlMjJwdCUyMikudG8ocXVhbnRpemVkX21vZGVsLmRldmljZSkudG8ocXVhbnRpemVkX21vZGVsLmR0eXBlKSUwQSUwQSUyMyUyMGF1dG8tY29tcGlsZSUyMHRoZSUyMHF1YW50aXplZCUyMG1vZGVsJTIwd2l0aCUyMCU2MGNhY2hlX2ltcGxlbWVudGF0aW9uJTNEJTIyc3RhdGljJTIyJTYwJTIwdG8lMjBnZXQlMjBzcGVlZCUyMHVwJTBBb3V0cHV0JTIwJTNEJTIwcXVhbnRpemVkX21vZGVsLmdlbmVyYXRlKCoqaW5wdXRfaWRzJTJDJTIwbWF4X25ld190b2tlbnMlM0QxMCUyQyUyMGNhY2hlX2ltcGxlbWVudGF0aW9uJTNEJTIyc3RhdGljJTIyKSUwQXByaW50KHRva2VuaXplci5kZWNvZGUob3V0cHV0JTVCMCU1RCUyQyUyMHNraXBfc3BlY2lhbF90b2tlbnMlM0RUcnVlKSk=",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> Int4WeightOnlyConfig


quant_config = Int4WeightOnlyConfig(group_size=<span class="hljs-number">128</span>, int4_packing_format=<span class="hljs-string">&quot;plain_int32&quot;</span>)
quantization_config = TorchAoConfig(quant_type=quant_config)

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
    quantization_config=quantization_config
)

tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(quantized_model.device).to(quantized_model.dtype)

<span class="hljs-comment"># auto-compile the quantized model with \`cache_implementation=&quot;static&quot;\` to get speed up</span>
output = quantized_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))`,lang:"py",wrap:!1})},$$slots:{default:!0}}),d(e,t)},$$slots:{default:!0}});var R=l(I,2);o(R,{title:"CPU",local:"cpu",headingTag:"h3"});var V=l(R,2);m(V,{id:"examples-CPU",options:["int8-dynamic-and-weight-only","int4-weight-only"],children:(e,r)=>{var t=y(),s=M(t);i(s,{id:"examples-CPU",option:"int8-dynamic-and-weight-only",children:(a,c)=>{n(a,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEludDhEeW5hbWljQWN0aXZhdGlvbkludDhXZWlnaHRDb25maWclMkMlMjBJbnQ4V2VpZ2h0T25seUNvbmZpZyUwQSUwQXF1YW50X2NvbmZpZyUyMCUzRCUyMEludDhEeW5hbWljQWN0aXZhdGlvbkludDhXZWlnaHRDb25maWcoKSUwQSUyMyUyMHF1YW50X2NvbmZpZyUyMCUzRCUyMEludDhXZWlnaHRPbmx5Q29uZmlnKCklMEFxdWFudGl6YXRpb25fY29uZmlnJTIwJTNEJTIwVG9yY2hBb0NvbmZpZyhxdWFudF90eXBlJTNEcXVhbnRfY29uZmlnKSUwQSUwQSUyMyUyMExvYWQlMjBhbmQlMjBxdWFudGl6ZSUyMHRoZSUyMG1vZGVsJTBBcXVhbnRpemVkX21vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUwQSUyMCUyMCUyMCUyMCUyMm1ldGEtbGxhbWElMkZMbGFtYS0zLjEtOEItSW5zdHJ1Y3QlMjIlMkMlMEElMjAlMjAlMjAlMjBkdHlwZSUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBkZXZpY2VfbWFwJTNEJTIyY3B1JTIyJTJDJTBBJTIwJTIwJTIwJTIwcXVhbnRpemF0aW9uX2NvbmZpZyUzRHF1YW50aXphdGlvbl9jb25maWclMEEpJTBBJTBBdG9rZW5pemVyJTIwJTNEJTIwQXV0b1Rva2VuaXplci5mcm9tX3ByZXRyYWluZWQoJTIybWV0YS1sbGFtYSUyRkxsYW1hLTMuMS04Qi1JbnN0cnVjdCUyMiklMEFpbnB1dF90ZXh0JTIwJTNEJTIwJTIyV2hhdCUyMGFyZSUyMHdlJTIwaGF2aW5nJTIwZm9yJTIwZGlubmVyJTNGJTIyJTBBaW5wdXRfaWRzJTIwJTNEJTIwdG9rZW5pemVyKGlucHV0X3RleHQlMkMlMjByZXR1cm5fdGVuc29ycyUzRCUyMnB0JTIyKS50byhxdWFudGl6ZWRfbW9kZWwuZGV2aWNlJTJDJTIwcXVhbnRpemVkX21vZGVsLmR0eXBlKSUwQSUwQSUyMyUyMGF1dG8tY29tcGlsZSUyMHRoZSUyMHF1YW50aXplZCUyMG1vZGVsJTIwd2l0aCUyMCU2MGNhY2hlX2ltcGxlbWVudGF0aW9uJTNEJTIyc3RhdGljJTIyJTYwJTIwdG8lMjBnZXQlMjBzcGVlZCUyMHVwJTBBb3V0cHV0JTIwJTNEJTIwcXVhbnRpemVkX21vZGVsLmdlbmVyYXRlKCoqaW5wdXRfaWRzJTJDJTIwbWF4X25ld190b2tlbnMlM0QxMCUyQyUyMGNhY2hlX2ltcGxlbWVudGF0aW9uJTNEJTIyc3RhdGljJTIyKSUwQXByaW50KHRva2VuaXplci5kZWNvZGUob3V0cHV0JTVCMCU1RCUyQyUyMHNraXBfc3BlY2lhbF90b2tlbnMlM0RUcnVlKSk=",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> Int8DynamicActivationInt8WeightConfig, Int8WeightOnlyConfig

quant_config = Int8DynamicActivationInt8WeightConfig()
<span class="hljs-comment"># quant_config = Int8WeightOnlyConfig()</span>
quantization_config = TorchAoConfig(quant_type=quant_config)

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;cpu&quot;</span>,
    quantization_config=quantization_config
)

tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(quantized_model.device, quantized_model.dtype)

<span class="hljs-comment"># auto-compile the quantized model with \`cache_implementation=&quot;static&quot;\` to get speed up</span>
output = quantized_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))`,lang:"py",wrap:!1})},$$slots:{default:!0}});var p=l(s,2);i(p,{id:"examples-CPU",option:"int4-weight-only",children:(a,c)=>{var u=pl(),h=l(M(u),2);n(h,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnByb3RvdHlwZS5xdWFudGl6YXRpb24uaW50NCUyMGltcG9ydCUyMFByb3RvdHlwZUludDRXZWlnaHRPbmx5Q29uZmlnJTBBJTBBcXVhbnRpemF0aW9uX2NvbmZpZyUyMCUzRCUyMFRvcmNoQW9Db25maWcoUHJvdG90eXBlSW50NFdlaWdodE9ubHlDb25maWcoZ3JvdXBfc2l6ZSUzRDEyOCUyQyUyMGludDRfY2hvb3NlX3FwYXJhbXNfYWxnb3JpdGhtJTNEJTIydGlueWdlbW0lMjIpKSUwQSUwQSUyMyUyMExvYWQlMjBhbmQlMjBxdWFudGl6ZSUyMHRoZSUyMG1vZGVsJTBBcXVhbnRpemVkX21vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUwQSUyMCUyMCUyMCUyMCUyMm1ldGEtbGxhbWElMkZMbGFtYS0zLjEtOEItSW5zdHJ1Y3QlMjIlMkMlMEElMjAlMjAlMjAlMjBkdHlwZSUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBkZXZpY2VfbWFwJTNEJTIyY3B1JTIyJTJDJTBBJTIwJTIwJTIwJTIwcXVhbnRpemF0aW9uX2NvbmZpZyUzRHF1YW50aXphdGlvbl9jb25maWclMEEpJTBBJTBBdG9rZW5pemVyJTIwJTNEJTIwQXV0b1Rva2VuaXplci5mcm9tX3ByZXRyYWluZWQoJTIybWV0YS1sbGFtYSUyRkxsYW1hLTMuMS04Qi1JbnN0cnVjdCUyMiklMEFpbnB1dF90ZXh0JTIwJTNEJTIwJTIyV2hhdCUyMGFyZSUyMHdlJTIwaGF2aW5nJTIwZm9yJTIwZGlubmVyJTNGJTIyJTBBaW5wdXRfaWRzJTIwJTNEJTIwdG9rZW5pemVyKGlucHV0X3RleHQlMkMlMjByZXR1cm5fdGVuc29ycyUzRCUyMnB0JTIyKS50byhxdWFudGl6ZWRfbW9kZWwuZGV2aWNlKS50byhxdWFudGl6ZWRfbW9kZWwuZHR5cGUpJTBBJTBBJTIzJTIwYXV0by1jb21waWxlJTIwdGhlJTIwcXVhbnRpemVkJTIwbW9kZWwlMjB3aXRoJTIwJTYwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIlNjAlMjB0byUyMGdldCUyMHNwZWVkJTIwdXAlMEFvdXRwdXQlMjAlM0QlMjBxdWFudGl6ZWRfbW9kZWwuZ2VuZXJhdGUoKippbnB1dF9pZHMlMkMlMjBtYXhfbmV3X3Rva2VucyUzRDEwJTJDJTIwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIpJTBBcHJpbnQodG9rZW5pemVyLmRlY29kZShvdXRwdXQlNUIwJTVEJTJDJTIwc2tpcF9zcGVjaWFsX3Rva2VucyUzRFRydWUpKQ==",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.prototype.quantization.int4 <span class="hljs-keyword">import</span> PrototypeInt4WeightOnlyConfig

quantization_config = TorchAoConfig(PrototypeInt4WeightOnlyConfig(group_size=<span class="hljs-number">128</span>, int4_choose_qparams_algorithm=<span class="hljs-string">&quot;tinygemm&quot;</span>))

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;cpu&quot;</span>,
    quantization_config=quantization_config
)

tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(quantized_model.device).to(quantized_model.dtype)

<span class="hljs-comment"># auto-compile the quantized model with \`cache_implementation=&quot;static&quot;\` to get speed up</span>
output = quantized_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))`,lang:"py",wrap:!1}),d(a,u)},$$slots:{default:!0}}),d(e,t)},$$slots:{default:!0}});var f=l(V,2);o(f,{title:"Per Module Quantization",local:"per-module-quantization",headingTag:"h3"});var B=l(f,2);o(B,{title:"1. Skip quantization for certain layers",local:"1-skip-quantization-for-certain-layers",headingTag:"h4"});var F=l(B,4);n(F,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0lMkMlMjBBdXRvVG9rZW5pemVyJTJDJTIwVG9yY2hBb0NvbmZpZyUwQSUwQW1vZGVsX2lkJTIwJTNEJTIwJTIybWV0YS1sbGFtYSUyRkxsYW1hLTMuMS04Qi1JbnN0cnVjdCUyMiUwQSUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEludDRXZWlnaHRPbmx5Q29uZmlnJTJDJTIwRnFuVG9Db25maWclMEFjb25maWclMjAlM0QlMjBJbnQ0V2VpZ2h0T25seUNvbmZpZyhncm91cF9zaXplJTNEMTI4KSUwQSUwQSUyMyUyMHNldCUyMGRlZmF1bHQlMjB0byUyMGludDQlMjAoZm9yJTIwbGluZWFycyklMkMlMjBhbmQlMjBza2lwJTIwcXVhbnRpemluZyUyMCU2MG1vZGVsLmxheWVycy4wLnNlbGZfYXR0bi5xX3Byb2olNjAlMEFxdWFudF9jb25maWclMjAlM0QlMjBGcW5Ub0NvbmZpZyglN0IlMjJfZGVmYXVsdCUyMiUzQSUyMGNvbmZpZyUyQyUyMCUyMm1vZGVsLmxheWVycy4wLnNlbGZfYXR0bi5xX3Byb2olMjIlM0ElMjBOb25lJTdEKSUwQXF1YW50aXphdGlvbl9jb25maWclMjAlM0QlMjBUb3JjaEFvQ29uZmlnKHF1YW50X3R5cGUlM0RxdWFudF9jb25maWcpJTBBcXVhbnRpemVkX21vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKG1vZGVsX2lkJTJDJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMkMlMjBkdHlwZSUzRHRvcmNoLmJmbG9hdDE2JTJDJTIwcXVhbnRpemF0aW9uX2NvbmZpZyUzRHF1YW50aXphdGlvbl9jb25maWcpJTBBJTIzJTIwbG1faGVhZCUyMGlzJTIwbm90JTIwcXVhbnRpemVkJTIwYW5kJTIwbW9kZWwubGF5ZXJzLjAuc2VsZl9hdHRuLnFfcHJvaiUyMGlzJTIwbm90JTIwcXVhbnRpemVkJTBBcHJpbnQoJTIycXVhbnRpemVkJTIwbW9kZWwlM0ElMjIlMkMlMjBxdWFudGl6ZWRfbW9kZWwpJTBBdG9rZW5pemVyJTIwJTNEJTIwQXV0b1Rva2VuaXplci5mcm9tX3ByZXRyYWluZWQobW9kZWxfaWQpJTBBJTBBJTIzJTIwTWFudWFsJTIwVGVzdGluZyUwQXByb21wdCUyMCUzRCUyMCUyMkhleSUyQyUyMGFyZSUyMHlvdSUyMGNvbnNjaW91cyUzRiUyMENhbiUyMHlvdSUyMHRhbGslMjB0byUyMG1lJTNGJTIyJTBBaW5wdXRzJTIwJTNEJTIwdG9rZW5pemVyKHByb21wdCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpLnRvKHF1YW50aXplZF9tb2RlbC5kZXZpY2UlMkMlMjBxdWFudGl6ZWRfbW9kZWwuZHR5cGUpJTBBZ2VuZXJhdGVkX2lkcyUyMCUzRCUyMHF1YW50aXplZF9tb2RlbC5nZW5lcmF0ZSgqKmlucHV0cyUyQyUyMG1heF9uZXdfdG9rZW5zJTNEMTI4KSUwQW91dHB1dF90ZXh0JTIwJTNEJTIwdG9rZW5pemVyLmJhdGNoX2RlY29kZSglMEElMjAlMjAlMjAlMjBnZW5lcmF0ZWRfaWRzJTJDJTIwc2tpcF9zcGVjaWFsX3Rva2VucyUzRFRydWUlMkMlMjBjbGVhbl91cF90b2tlbml6YXRpb25fc3BhY2VzJTNERmFsc2UlMEEpJTBBcHJpbnQob3V0cHV0X3RleHQp",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoModelForCausalLM, AutoTokenizer, TorchAoConfig

model_id = <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>

<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> Int4WeightOnlyConfig, FqnToConfig
config = Int4WeightOnlyConfig(group_size=<span class="hljs-number">128</span>)

<span class="hljs-comment"># set default to int4 (for linears), and skip quantizing \`model.layers.0.self_attn.q_proj\`</span>
quant_config = FqnToConfig({<span class="hljs-string">&quot;_default&quot;</span>: config, <span class="hljs-string">&quot;model.layers.0.self_attn.q_proj&quot;</span>: <span class="hljs-literal">None</span>})
quantization_config = TorchAoConfig(quant_type=quant_config)
quantized_model = AutoModelForCausalLM.from_pretrained(model_id, device_map=<span class="hljs-string">&quot;auto&quot;</span>, dtype=torch.bfloat16, quantization_config=quantization_config)
<span class="hljs-comment"># lm_head is not quantized and model.layers.0.self_attn.q_proj is not quantized</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;quantized model:&quot;</span>, quantized_model)
tokenizer = AutoTokenizer.from_pretrained(model_id)

<span class="hljs-comment"># Manual Testing</span>
prompt = <span class="hljs-string">&quot;Hey, are you conscious? Can you talk to me?&quot;</span>
inputs = tokenizer(prompt, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(quantized_model.device, quantized_model.dtype)
generated_ids = quantized_model.generate(**inputs, max_new_tokens=<span class="hljs-number">128</span>)
output_text = tokenizer.batch_decode(
    generated_ids, skip_special_tokens=<span class="hljs-literal">True</span>, clean_up_tokenization_spaces=<span class="hljs-literal">False</span>
)
<span class="hljs-built_in">print</span>(output_text)`,lang:"py",wrap:!1});var k=l(F,2);o(k,{title:"2. Quantizing different layers with different quantization configs (no regex)",local:"2-quantizing-different-layers-with-different-quantization-configs-no-regex",headingTag:"h4"});var _=l(k,2);n(_,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0lMkMlMjBBdXRvVG9rZW5pemVyJTJDJTIwVG9yY2hBb0NvbmZpZyUwQSUwQW1vZGVsX2lkJTIwJTNEJTIwJTIyZmFjZWJvb2slMkZvcHQtMTI1bSUyMiUwQSUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEludDRXZWlnaHRPbmx5Q29uZmlnJTJDJTIwRnFuVG9Db25maWclMkMlMjBJbnQ4RHluYW1pY0FjdGl2YXRpb25JbnQ0V2VpZ2h0Q29uZmlnJTJDJTIwSW50eFdlaWdodE9ubHlDb25maWclMkMlMjBQZXJBeGlzJTJDJTIwTWFwcGluZ1R5cGUlMEElMEF3ZWlnaHRfZHR5cGUlMjAlM0QlMjB0b3JjaC5pbnQ4JTBBZ3JhbnVsYXJpdHklMjAlM0QlMjBQZXJBeGlzKDApJTBBbWFwcGluZ190eXBlJTIwJTNEJTIwTWFwcGluZ1R5cGUuQVNZTU1FVFJJQyUwQWVtYmVkZGluZ19jb25maWclMjAlM0QlMjBJbnR4V2VpZ2h0T25seUNvbmZpZyglMEElMjAlMjAlMjAlMjB3ZWlnaHRfZHR5cGUlM0R3ZWlnaHRfZHR5cGUlMkMlMEElMjAlMjAlMjAlMjBncmFudWxhcml0eSUzRGdyYW51bGFyaXR5JTJDJTBBJTIwJTIwJTIwJTIwbWFwcGluZ190eXBlJTNEbWFwcGluZ190eXBlJTJDJTBBKSUwQWxpbmVhcl9jb25maWclMjAlM0QlMjBJbnQ4RHluYW1pY0FjdGl2YXRpb25JbnQ0V2VpZ2h0Q29uZmlnKGdyb3VwX3NpemUlM0QxMjgpJTBBcXVhbnRfY29uZmlnJTIwJTNEJTIwRnFuVG9Db25maWcoJTdCJTIyX2RlZmF1bHQlMjIlM0ElMjBsaW5lYXJfY29uZmlnJTJDJTIwJTIybW9kZWwuZGVjb2Rlci5lbWJlZF90b2tlbnMlMjIlM0ElMjBlbWJlZGRpbmdfY29uZmlnJTJDJTIwJTIybW9kZWwuZGVjb2Rlci5lbWJlZF9wb3NpdGlvbnMlMjIlM0ElMjBOb25lJTdEKSUwQSUyMyUyMHNldCUyMCU2MGluY2x1ZGVfZW1iZWRkaW5nJTYwJTIwdG8lMjBUcnVlJTIwaW4lMjBvcmRlciUyMHRvJTIwaW5jbHVkZSUyMGVtYmVkZGluZyUyMGluJTIwcXVhbnRpemF0aW9uJTBBJTIzJTIwd2hlbiUyMCU2MGluY2x1ZGVfZW1iZWRkaW5nJTYwJTIwaXMlMjBUcnVlJTJDJTIwd2UnbGwlMjByZW1vdmUlMjBpbnB1dCUyMGVtYmVkZGluZyUyMGZyb20lMjAlNjBtb2R1bGVzX25vdF90b19jb252ZXJ0JTYwJTIwYXMlMjB3ZWxsJTBBcXVhbnRpemF0aW9uX2NvbmZpZyUyMCUzRCUyMFRvcmNoQW9Db25maWcocXVhbnRfdHlwZSUzRHF1YW50X2NvbmZpZyUyQyUyMGluY2x1ZGVfZW1iZWRkaW5nJTNEVHJ1ZSklMEFxdWFudGl6ZWRfbW9kZWwlMjAlM0QlMjBBdXRvTW9kZWxGb3JDYXVzYWxMTS5mcm9tX3ByZXRyYWluZWQobW9kZWxfaWQlMkMlMjBkZXZpY2VfbWFwJTNEJTIyY3B1JTIyJTJDJTIwZHR5cGUlM0R0b3JjaC5iZmxvYXQxNiUyQyUyMHF1YW50aXphdGlvbl9jb25maWclM0RxdWFudGl6YXRpb25fY29uZmlnKSUwQXByaW50KCUyMnF1YW50aXplZCUyMG1vZGVsJTNBJTIyJTJDJTIwcXVhbnRpemVkX21vZGVsKSUwQSUyMyUyMG1ha2UlMjBzdXJlJTIwZW1iZWRkaW5nJTIwaXMlMjBxdWFudGl6ZWQlMEFwcmludCglMjJlbWJlZF90b2tlbnMlMjB3ZWlnaHQlM0ElMjIlMkMlMjBxdWFudGl6ZWRfbW9kZWwubW9kZWwuZGVjb2Rlci5lbWJlZF90b2tlbnMud2VpZ2h0KSUwQXRva2VuaXplciUyMCUzRCUyMEF1dG9Ub2tlbml6ZXIuZnJvbV9wcmV0cmFpbmVkKG1vZGVsX2lkKSUwQSUwQSUyMyUyME1hbnVhbCUyMFRlc3RpbmclMEFwcm9tcHQlMjAlM0QlMjAlMjJIZXklMkMlMjBhcmUlMjB5b3UlMjBjb25zY2lvdXMlM0YlMjBDYW4lMjB5b3UlMjB0YWxrJTIwdG8lMjBtZSUzRiUyMiUwQWlucHV0cyUyMCUzRCUyMHRva2VuaXplcihwcm9tcHQlMkMlMjByZXR1cm5fdGVuc29ycyUzRCUyMnB0JTIyKS50byglMjJjcHUlMjIlMkMlMjBxdWFudGl6ZWRfbW9kZWwuZHR5cGUpJTBBZ2VuZXJhdGVkX2lkcyUyMCUzRCUyMHF1YW50aXplZF9tb2RlbC5nZW5lcmF0ZSgqKmlucHV0cyUyQyUyMG1heF9uZXdfdG9rZW5zJTNEMTI4JTJDJTIwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIpJTBBb3V0cHV0X3RleHQlMjAlM0QlMjB0b2tlbml6ZXIuYmF0Y2hfZGVjb2RlKCUwQSUyMCUyMCUyMCUyMGdlbmVyYXRlZF9pZHMlMkMlMjBza2lwX3NwZWNpYWxfdG9rZW5zJTNEVHJ1ZSUyQyUyMGNsZWFuX3VwX3Rva2VuaXphdGlvbl9zcGFjZXMlM0RGYWxzZSUwQSklMEFwcmludChvdXRwdXRfdGV4dCk=",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoModelForCausalLM, AutoTokenizer, TorchAoConfig

model_id = <span class="hljs-string">&quot;facebook/opt-125m&quot;</span>

<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> Int4WeightOnlyConfig, FqnToConfig, Int8DynamicActivationInt4WeightConfig, IntxWeightOnlyConfig, PerAxis, MappingType

weight_dtype = torch.int8
granularity = PerAxis(<span class="hljs-number">0</span>)
mapping_type = MappingType.ASYMMETRIC
embedding_config = IntxWeightOnlyConfig(
    weight_dtype=weight_dtype,
    granularity=granularity,
    mapping_type=mapping_type,
)
linear_config = Int8DynamicActivationInt4WeightConfig(group_size=<span class="hljs-number">128</span>)
quant_config = FqnToConfig({<span class="hljs-string">&quot;_default&quot;</span>: linear_config, <span class="hljs-string">&quot;model.decoder.embed_tokens&quot;</span>: embedding_config, <span class="hljs-string">&quot;model.decoder.embed_positions&quot;</span>: <span class="hljs-literal">None</span>})
<span class="hljs-comment"># set \`include_embedding\` to True in order to include embedding in quantization</span>
<span class="hljs-comment"># when \`include_embedding\` is True, we&#x27;ll remove input embedding from \`modules_not_to_convert\` as well</span>
quantization_config = TorchAoConfig(quant_type=quant_config, include_embedding=<span class="hljs-literal">True</span>)
quantized_model = AutoModelForCausalLM.from_pretrained(model_id, device_map=<span class="hljs-string">&quot;cpu&quot;</span>, dtype=torch.bfloat16, quantization_config=quantization_config)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;quantized model:&quot;</span>, quantized_model)
<span class="hljs-comment"># make sure embedding is quantized</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;embed_tokens weight:&quot;</span>, quantized_model.model.decoder.embed_tokens.weight)
tokenizer = AutoTokenizer.from_pretrained(model_id)

<span class="hljs-comment"># Manual Testing</span>
prompt = <span class="hljs-string">&quot;Hey, are you conscious? Can you talk to me?&quot;</span>
inputs = tokenizer(prompt, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(<span class="hljs-string">&quot;cpu&quot;</span>, quantized_model.dtype)
generated_ids = quantized_model.generate(**inputs, max_new_tokens=<span class="hljs-number">128</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>)
output_text = tokenizer.batch_decode(
    generated_ids, skip_special_tokens=<span class="hljs-literal">True</span>, clean_up_tokenization_spaces=<span class="hljs-literal">False</span>
)
<span class="hljs-built_in">print</span>(output_text)`,lang:"py",wrap:!1});var C=l(_,2);o(C,{title:"3. Quantizing different layers with different quantization configs (with regex)",local:"3-quantizing-different-layers-with-different-quantization-configs-with-regex",headingTag:"h4"});var z=l(C,4);n(z,{code:"aW1wb3J0JTIwbG9nZ2luZyUwQSUwQWltcG9ydCUyMHRvcmNoJTBBZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUyQyUyMFRvcmNoQW9Db25maWclMEElMEElMjMlMjBDb25maWd1cmUlMjBsb2dnaW5nJTIwdG8lMjBzZWUlMjB3YXJuaW5ncyUyMGFuZCUyMGRlYnVnJTIwaW5mb3JtYXRpb24lMEFsb2dnaW5nLmJhc2ljQ29uZmlnKCUwQSUyMCUyMCUyMCUyMGxldmVsJTNEbG9nZ2luZy5JTkZPJTJDJTIwZm9ybWF0JTNEJTIyJTI1KG5hbWUpcyUyMC0lMjAlMjUobGV2ZWxuYW1lKXMlMjAtJTIwJTI1KG1lc3NhZ2UpcyUyMiUwQSklMEElMEElMjMlMjBFbmFibGUlMjBzcGVjaWZpYyUyMGxvZ2dlcnMlMjB0aGF0JTIwbWlnaHQlMjBjb250YWluJTIwdGhlJTIwc2VyaWFsaXphdGlvbiUyMHdhcm5pbmdzJTBBbG9nZ2luZy5nZXRMb2dnZXIoJTIydHJhbnNmb3JtZXJzJTIyKS5zZXRMZXZlbChsb2dnaW5nLklORk8pJTBBbG9nZ2luZy5nZXRMb2dnZXIoJTIydG9yY2hhbyUyMikuc2V0TGV2ZWwobG9nZ2luZy5JTkZPKSUwQWxvZ2dpbmcuZ2V0TG9nZ2VyKCUyMnNhZmV0ZW5zb3JzJTIyKS5zZXRMZXZlbChsb2dnaW5nLklORk8pJTBBbG9nZ2luZy5nZXRMb2dnZXIoJTIyaHVnZ2luZ2ZhY2VfaHViJTIyKS5zZXRMZXZlbChsb2dnaW5nLklORk8pJTBBJTBBbW9kZWxfaWQlMjAlM0QlMjAlMjJmYWNlYm9vayUyRm9wdC0xMjVtJTIyJTBBJTBBZnJvbSUyMHRvcmNoYW8ucXVhbnRpemF0aW9uJTIwaW1wb3J0JTIwKCUwQSUyMCUyMCUyMCUyMEZsb2F0OER5bmFtaWNBY3RpdmF0aW9uRmxvYXQ4V2VpZ2h0Q29uZmlnJTJDJTBBJTIwJTIwJTIwJTIwSW50NFdlaWdodE9ubHlDb25maWclMkMlMEElMjAlMjAlMjAlMjBJbnR4V2VpZ2h0T25seUNvbmZpZyUyQyUwQSUyMCUyMCUyMCUyMFBlclJvdyUyQyUwQSUyMCUyMCUyMCUyMFBlckF4aXMlMkMlMEElMjAlMjAlMjAlMjBGcW5Ub0NvbmZpZyUyQyUwQSUyMCUyMCUyMCUyMEZsb2F0OFRlbnNvciUyQyUwQSUyMCUyMCUyMCUyMEludDRUaWxlUGFja2VkVG80ZFRlbnNvciUyQyUwQSUyMCUyMCUyMCUyMEludHhVbnBhY2tlZFRvSW50OFRlbnNvciUyQyUwQSklMEElMEFmbG9hdDhkeW4lMjAlM0QlMjBGbG9hdDhEeW5hbWljQWN0aXZhdGlvbkZsb2F0OFdlaWdodENvbmZpZyhncmFudWxhcml0eSUzRFBlclJvdygpKSUwQWludDR3byUyMCUzRCUyMEludDRXZWlnaHRPbmx5Q29uZmlnKGludDRfcGFja2luZ19mb3JtYXQlM0QlMjJ0aWxlX3BhY2tlZF90b180ZCUyMiklMEFpbnR4d28lMjAlM0QlMjBJbnR4V2VpZ2h0T25seUNvbmZpZyh3ZWlnaHRfZHR5cGUlM0R0b3JjaC5pbnQ4JTJDJTIwZ3JhbnVsYXJpdHklM0RQZXJBeGlzKDApKSUwQSUwQXFjb25maWdfZGljdCUyMCUzRCUyMCU3QiUwQSUyMCUyMCUyMCUyMCUyMyUyMGhpZ2hlc3QlMjBwcmlvcml0eSUwQSUyMCUyMCUyMCUyMCUyMm1vZGVsLmRlY29kZXIubGF5ZXJzLjMuc2VsZl9hdHRuLnFfcHJvaiUyMiUzQSUyMGludDR3byUyQyUwQSUyMCUyMCUyMCUyMCUyMm1vZGVsLmRlY29kZXIubGF5ZXJzLjMuc2VsZl9hdHRuLmtfcHJvaiUyMiUzQSUyMGludDR3byUyQyUwQSUyMCUyMCUyMCUyMCUyMm1vZGVsLmRlY29kZXIubGF5ZXJzLjMuc2VsZl9hdHRuLnZfcHJvaiUyMiUzQSUyMGludDR3byUyQyUwQSUyMCUyMCUyMCUyMCUyMyUyMHZsbG0lMEElMjAlMjAlMjAlMjAlMjJtb2RlbC5kZWNvZGVyLmxheWVycy4zLnNlbGZfYXR0bi5xa3ZfcHJvaiUyMiUzQSUyMGludDR3byUyQyUwQSUwQSUyMCUyMCUyMCUyMCUyMnJlJTNBbW9kZWwlNUMuZGVjb2RlciU1Qy5sYXllcnMlNUMuLiUyQiU1Qy5zZWxmX2F0dG4lNUMucV9wcm9qJTIyJTNBJTIwZmxvYXQ4ZHluJTJDJTBBJTIwJTIwJTIwJTIwJTIycmUlM0Ftb2RlbCU1Qy5kZWNvZGVyJTVDLmxheWVycyU1Qy4uJTJCJTVDLnNlbGZfYXR0biU1Qy5rX3Byb2olMjIlM0ElMjBmbG9hdDhkeW4lMkMlMEElMjAlMjAlMjAlMjAlMjJyZSUzQW1vZGVsJTVDLmRlY29kZXIlNUMubGF5ZXJzJTVDLi4lMkIlNUMuc2VsZl9hdHRuJTVDLnZfcHJvaiUyMiUzQSUyMGZsb2F0OGR5biUyQyUwQSUyMCUyMCUyMCUyMCUyMyUyMHRoaXMlMjBzaG91bGQlMjBub3QlMjB0YWtlJTIwZWZmZWN0JTIwYW5kJTIwd2UnbGwlMjBmYWxsYmFjayUyMHRvJTIwX2RlZmF1bHQlMEElMjAlMjAlMjAlMjAlMjMlMjBzaW5jZSUyMG5vJTIwZnVsbCUyMG1hY2glMjAobWlzc2luZyUyMCU2MGolNjAlMjBpbiUyMHRoZSUyMGVuZCklMEElMjAlMjAlMjAlMjAlMjJyZSUzQW1vZGVsJTVDLmRlY29kZXIlNUMubGF5ZXJzJTVDLi4lMkIlNUMuc2VsZl9hdHRuJTVDLm91dF9wcm8lMjIlM0ElMjBmbG9hdDhkeW4lMkMlMEElMjAlMjAlMjAlMjAlMjMlMjB2bGxtJTBBJTIwJTIwJTIwJTIwJTIycmUlM0Ftb2RlbCU1Qy5kZWNvZGVyJTVDLmxheWVycyU1Qy4uJTJCJTVDLnNlbGZfYXR0biU1Qy5xa3ZfcHJvaiUyMiUzQSUyMGZsb2F0OGR5biUyQyUwQSUwQSUyMCUyMCUyMCUyMCUyMl9kZWZhdWx0JTIyJTNBJTIwaW50eHdvJTJDJTBBJTdEJTBBcXVhbnRfY29uZmlnJTIwJTNEJTIwRnFuVG9Db25maWcocWNvbmZpZ19kaWN0KSUwQXF1YW50aXphdGlvbl9jb25maWclMjAlM0QlMjBUb3JjaEFvQ29uZmlnKHF1YW50X3R5cGUlM0RxdWFudF9jb25maWcpJTBBcXVhbnRpemVkX21vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUwQSUyMCUyMCUyMCUyMG1vZGVsX2lkJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBkdHlwZSUzRHRvcmNoLmJmbG9hdDE2JTJDJTBBJTIwJTIwJTIwJTIwcXVhbnRpemF0aW9uX2NvbmZpZyUzRHF1YW50aXphdGlvbl9jb25maWclMkMlMEEpJTBBcHJpbnQoJTIycXVhbnRpemVkJTIwbW9kZWwlM0ElMjIlMkMlMjBxdWFudGl6ZWRfbW9kZWwpJTBBdG9rZW5pemVyJTIwJTNEJTIwQXV0b1Rva2VuaXplci5mcm9tX3ByZXRyYWluZWQobW9kZWxfaWQpJTBBZm9yJTIwaSUyMGluJTIwcmFuZ2UoMTIpJTNBJTBBJTIwJTIwJTIwJTIwaWYlMjBpJTIwJTNEJTNEJTIwMyUzQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGFzc2VydCUyMGlzaW5zdGFuY2UocXVhbnRpemVkX21vZGVsLm1vZGVsLmRlY29kZXIubGF5ZXJzJTVCaSU1RC5zZWxmX2F0dG4ucV9wcm9qLndlaWdodCUyQyUyMEludDRUaWxlUGFja2VkVG80ZFRlbnNvciklMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBhc3NlcnQlMjBpc2luc3RhbmNlKHF1YW50aXplZF9tb2RlbC5tb2RlbC5kZWNvZGVyLmxheWVycyU1QmklNUQuc2VsZl9hdHRuLmtfcHJvai53ZWlnaHQlMkMlMjBJbnQ0VGlsZVBhY2tlZFRvNGRUZW5zb3IpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwYXNzZXJ0JTIwaXNpbnN0YW5jZShxdWFudGl6ZWRfbW9kZWwubW9kZWwuZGVjb2Rlci5sYXllcnMlNUJpJTVELnNlbGZfYXR0bi52X3Byb2oud2VpZ2h0JTJDJTIwSW50NFRpbGVQYWNrZWRUbzRkVGVuc29yKSUwQSUyMCUyMCUyMCUyMGVsc2UlM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBhc3NlcnQlMjBpc2luc3RhbmNlKHF1YW50aXplZF9tb2RlbC5tb2RlbC5kZWNvZGVyLmxheWVycyU1QmklNUQuc2VsZl9hdHRuLnFfcHJvai53ZWlnaHQlMkMlMjBGbG9hdDhUZW5zb3IpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwYXNzZXJ0JTIwaXNpbnN0YW5jZShxdWFudGl6ZWRfbW9kZWwubW9kZWwuZGVjb2Rlci5sYXllcnMlNUJpJTVELnNlbGZfYXR0bi5rX3Byb2oud2VpZ2h0JTJDJTIwRmxvYXQ4VGVuc29yKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGFzc2VydCUyMGlzaW5zdGFuY2UocXVhbnRpemVkX21vZGVsLm1vZGVsLmRlY29kZXIubGF5ZXJzJTVCaSU1RC5zZWxmX2F0dG4udl9wcm9qLndlaWdodCUyQyUyMEZsb2F0OFRlbnNvciklMEElMjAlMjAlMjAlMjBhc3NlcnQlMjBpc2luc3RhbmNlKHF1YW50aXplZF9tb2RlbC5tb2RlbC5kZWNvZGVyLmxheWVycyU1QmklNUQuc2VsZl9hdHRuLm91dF9wcm9qLndlaWdodCUyQyUyMEludHhVbnBhY2tlZFRvSW50OFRlbnNvciklMEElMEElMjMlMjBNYW51YWwlMjBUZXN0aW5nJTBBcHJvbXB0JTIwJTNEJTIwJTIyV2hhdCUyMGFyZSUyMHdlJTIwaGF2aW5nJTIwZm9yJTIwZGlubmVyJTNGJTIyJTBBcHJpbnQoJTIyUHJvbXB0JTNBJTIyJTJDJTIwcHJvbXB0KSUwQWlucHV0cyUyMCUzRCUyMHRva2VuaXplciglMEElMjAlMjAlMjAlMjBwcm9tcHQlMkMlMEElMjAlMjAlMjAlMjByZXR1cm5fdGVuc29ycyUzRCUyMnB0JTIyJTJDJTBBKS50byhxdWFudGl6ZWRfbW9kZWwuZGV2aWNlJTJDJTIwcXVhbnRpemVkX21vZGVsLmR0eXBlKSUwQSUyMyUyMHNldHRpbmclMjB0ZW1wZXJhdHVyZSUyMHRvJTIwMCUyMHRvJTIwbWFrZSUyMHN1cmUlMjByZXN1bHQlMjBkZXRlcm1pbmlzdGljJTBBZ2VuZXJhdGVkX2lkcyUyMCUzRCUyMHF1YW50aXplZF9tb2RlbC5nZW5lcmF0ZSgqKmlucHV0cyUyQyUyMG1heF9uZXdfdG9rZW5zJTNEMTI4JTJDJTIwdGVtcGVyYXR1cmUlM0QwKSUwQSUwQWNvcnJlY3Rfb3V0cHV0X3RleHQlMjAlM0QlMjB0b2tlbml6ZXIuYmF0Y2hfZGVjb2RlKCUwQSUyMCUyMCUyMCUyMGdlbmVyYXRlZF9pZHMlMkMlMjBza2lwX3NwZWNpYWxfdG9rZW5zJTNEVHJ1ZSUyQyUyMGNsZWFuX3VwX3Rva2VuaXphdGlvbl9zcGFjZXMlM0RGYWxzZSUwQSklMEFwcmludCglMjJSZXNwb25zZSUzQSUyMiUyQyUyMGNvcnJlY3Rfb3V0cHV0X3RleHQlNUIwJTVEJTVCbGVuKHByb21wdCklMjAlM0ElNUQpJTBBJTBBJTBBJTIzJTIwTG9hZCUyMG1vZGVsJTIwZnJvbSUyMHNhdmVkJTIwY2hlY2twb2ludCUwQXJlbG9hZGVkX21vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUwQSUyMCUyMCUyMCUyMHNhdmVfdG8lMkMlMEElMjAlMjAlMjAlMjBkZXZpY2VfbWFwJTNEdG9yY2guYWNjZWxlcmF0b3IuY3VycmVudF9hY2NlbGVyYXRvcigpJTJDJTBBJTIwJTIwJTIwJTIwZHR5cGUlM0R0b3JjaC5iZmxvYXQxNiUyQyUwQSUyMCUyMCUyMCUyMCUyMyUyMHF1YW50aXphdGlvbl9jb25maWclM0RxdWFudGl6YXRpb25fY29uZmlnJTJDJTBBKSUwQSUwQWdlbmVyYXRlZF9pZHMlMjAlM0QlMjByZWxvYWRlZF9tb2RlbC5nZW5lcmF0ZSgqKmlucHV0cyUyQyUyMG1heF9uZXdfdG9rZW5zJTNEMTI4JTJDJTIwdGVtcGVyYXR1cmUlM0QwKSUwQW91dHB1dF90ZXh0JTIwJTNEJTIwdG9rZW5pemVyLmJhdGNoX2RlY29kZSglMEElMjAlMjAlMjAlMjBnZW5lcmF0ZWRfaWRzJTJDJTIwc2tpcF9zcGVjaWFsX3Rva2VucyUzRFRydWUlMkMlMjBjbGVhbl91cF90b2tlbml6YXRpb25fc3BhY2VzJTNERmFsc2UlMEEpJTBBcHJpbnQoJTIyUmVzcG9uc2UlM0ElMjIlMkMlMjBvdXRwdXRfdGV4dCU1QjAlNUQlNUJsZW4ocHJvbXB0KSUyMCUzQSU1RCklMEElMEFhc3NlcnQoY29ycmVjdF9vdXRwdXRfdGV4dCUyMCUzRCUzRCUyMG91dHB1dF90ZXh0KQ==",highlighted:`<span class="hljs-keyword">import</span> logging

<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoModelForCausalLM, AutoTokenizer, TorchAoConfig

<span class="hljs-comment"># Configure logging to see warnings and debug information</span>
logging.basicConfig(
    level=logging.INFO, <span class="hljs-built_in">format</span>=<span class="hljs-string">&quot;%(name)s - %(levelname)s - %(message)s&quot;</span>
)

<span class="hljs-comment"># Enable specific loggers that might contain the serialization warnings</span>
logging.getLogger(<span class="hljs-string">&quot;transformers&quot;</span>).setLevel(logging.INFO)
logging.getLogger(<span class="hljs-string">&quot;torchao&quot;</span>).setLevel(logging.INFO)
logging.getLogger(<span class="hljs-string">&quot;safetensors&quot;</span>).setLevel(logging.INFO)
logging.getLogger(<span class="hljs-string">&quot;huggingface_hub&quot;</span>).setLevel(logging.INFO)

model_id = <span class="hljs-string">&quot;facebook/opt-125m&quot;</span>

<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> (
    Float8DynamicActivationFloat8WeightConfig,
    Int4WeightOnlyConfig,
    IntxWeightOnlyConfig,
    PerRow,
    PerAxis,
    FqnToConfig,
    Float8Tensor,
    Int4TilePackedTo4dTensor,
    IntxUnpackedToInt8Tensor,
)

float8dyn = Float8DynamicActivationFloat8WeightConfig(granularity=PerRow())
int4wo = Int4WeightOnlyConfig(int4_packing_format=<span class="hljs-string">&quot;tile_packed_to_4d&quot;</span>)
intxwo = IntxWeightOnlyConfig(weight_dtype=torch.int8, granularity=PerAxis(<span class="hljs-number">0</span>))

qconfig_dict = {
    <span class="hljs-comment"># highest priority</span>
    <span class="hljs-string">&quot;model.decoder.layers.3.self_attn.q_proj&quot;</span>: int4wo,
    <span class="hljs-string">&quot;model.decoder.layers.3.self_attn.k_proj&quot;</span>: int4wo,
    <span class="hljs-string">&quot;model.decoder.layers.3.self_attn.v_proj&quot;</span>: int4wo,
    <span class="hljs-comment"># vllm</span>
    <span class="hljs-string">&quot;model.decoder.layers.3.self_attn.qkv_proj&quot;</span>: int4wo,

    <span class="hljs-string">&quot;re:model\\.decoder\\.layers\\..+\\.self_attn\\.q_proj&quot;</span>: float8dyn,
    <span class="hljs-string">&quot;re:model\\.decoder\\.layers\\..+\\.self_attn\\.k_proj&quot;</span>: float8dyn,
    <span class="hljs-string">&quot;re:model\\.decoder\\.layers\\..+\\.self_attn\\.v_proj&quot;</span>: float8dyn,
    <span class="hljs-comment"># this should not take effect and we&#x27;ll fallback to _default</span>
    <span class="hljs-comment"># since no full mach (missing \`j\` in the end)</span>
    <span class="hljs-string">&quot;re:model\\.decoder\\.layers\\..+\\.self_attn\\.out_pro&quot;</span>: float8dyn,
    <span class="hljs-comment"># vllm</span>
    <span class="hljs-string">&quot;re:model\\.decoder\\.layers\\..+\\.self_attn\\.qkv_proj&quot;</span>: float8dyn,

    <span class="hljs-string">&quot;_default&quot;</span>: intxwo,
}
quant_config = FqnToConfig(qconfig_dict)
quantization_config = TorchAoConfig(quant_type=quant_config)
quantized_model = AutoModelForCausalLM.from_pretrained(
    model_id,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
    dtype=torch.bfloat16,
    quantization_config=quantization_config,
)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;quantized model:&quot;</span>, quantized_model)
tokenizer = AutoTokenizer.from_pretrained(model_id)
<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">12</span>):
    <span class="hljs-keyword">if</span> i == <span class="hljs-number">3</span>:
        <span class="hljs-keyword">assert</span> <span class="hljs-built_in">isinstance</span>(quantized_model.model.decoder.layers[i].self_attn.q_proj.weight, Int4TilePackedTo4dTensor)
        <span class="hljs-keyword">assert</span> <span class="hljs-built_in">isinstance</span>(quantized_model.model.decoder.layers[i].self_attn.k_proj.weight, Int4TilePackedTo4dTensor)
        <span class="hljs-keyword">assert</span> <span class="hljs-built_in">isinstance</span>(quantized_model.model.decoder.layers[i].self_attn.v_proj.weight, Int4TilePackedTo4dTensor)
    <span class="hljs-keyword">else</span>:
        <span class="hljs-keyword">assert</span> <span class="hljs-built_in">isinstance</span>(quantized_model.model.decoder.layers[i].self_attn.q_proj.weight, Float8Tensor)
        <span class="hljs-keyword">assert</span> <span class="hljs-built_in">isinstance</span>(quantized_model.model.decoder.layers[i].self_attn.k_proj.weight, Float8Tensor)
        <span class="hljs-keyword">assert</span> <span class="hljs-built_in">isinstance</span>(quantized_model.model.decoder.layers[i].self_attn.v_proj.weight, Float8Tensor)
    <span class="hljs-keyword">assert</span> <span class="hljs-built_in">isinstance</span>(quantized_model.model.decoder.layers[i].self_attn.out_proj.weight, IntxUnpackedToInt8Tensor)

<span class="hljs-comment"># Manual Testing</span>
prompt = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Prompt:&quot;</span>, prompt)
inputs = tokenizer(
    prompt,
    return_tensors=<span class="hljs-string">&quot;pt&quot;</span>,
).to(quantized_model.device, quantized_model.dtype)
<span class="hljs-comment"># setting temperature to 0 to make sure result deterministic</span>
generated_ids = quantized_model.generate(**inputs, max_new_tokens=<span class="hljs-number">128</span>, temperature=<span class="hljs-number">0</span>)

correct_output_text = tokenizer.batch_decode(
    generated_ids, skip_special_tokens=<span class="hljs-literal">True</span>, clean_up_tokenization_spaces=<span class="hljs-literal">False</span>
)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Response:&quot;</span>, correct_output_text[<span class="hljs-number">0</span>][<span class="hljs-built_in">len</span>(prompt) :])


<span class="hljs-comment"># Load model from saved checkpoint</span>
reloaded_model = AutoModelForCausalLM.from_pretrained(
    save_to,
    device_map=torch.accelerator.current_accelerator(),
    dtype=torch.bfloat16,
    <span class="hljs-comment"># quantization_config=quantization_config,</span>
)

generated_ids = reloaded_model.generate(**inputs, max_new_tokens=<span class="hljs-number">128</span>, temperature=<span class="hljs-number">0</span>)
output_text = tokenizer.batch_decode(
    generated_ids, skip_special_tokens=<span class="hljs-literal">True</span>, clean_up_tokenization_spaces=<span class="hljs-literal">False</span>
)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Response:&quot;</span>, output_text[<span class="hljs-number">0</span>][<span class="hljs-built_in">len</span>(prompt) :])

<span class="hljs-keyword">assert</span>(correct_output_text == output_text)`,lang:"py",wrap:!1});var Q=l(z,2);o(Q,{title:"Serialization",local:"serialization",headingTag:"h2"});var q=l(Q,4);m(q,{id:"serialization-examples",options:["save-locally","push-to-huggingface-hub"],children:(e,r)=>{var t=y(),s=M(t);i(s,{id:"serialization-examples",option:"save-locally",children:(a,c)=>{n(a,{code:"JTIzJTIwdG9yY2hhbyUyMCUzRSUzRCUyMDAuMTUlMEFvdXRwdXRfZGlyJTIwJTNEJTIwJTIybGxhbWEzLThiLWludDR3by0xMjglMjIlMEFxdWFudGl6ZWRfbW9kZWwuc2F2ZV9wcmV0cmFpbmVkKCUyMmxsYW1hMy04Yi1pbnQ0d28tMTI4JTIyKQ==",highlighted:`<span class="hljs-comment"># torchao &gt;= 0.15</span>
output_dir = <span class="hljs-string">&quot;llama3-8b-int4wo-128&quot;</span>
quantized_model.save_pretrained(<span class="hljs-string">&quot;llama3-8b-int4wo-128&quot;</span>)`,lang:"py",wrap:!1})},$$slots:{default:!0}});var p=l(s,2);i(p,{id:"serialization-examples",option:"push-to-huggingface-hub",children:(a,c)=>{var u=y(),h=M(u);n(h,{code:"JTIzJTIwdG9yY2hhbyUyMCUzRSUzRCUyMDAuMTUlMEFVU0VSX0lEJTIwJTNEJTIwJTIyeW91cl9odWdnaW5nZmFjZV91c2VyX2lkJTIyJTBBUkVQT19JRCUyMCUzRCUyMCUyMmxsYW1hMy04Yi1pbnQ0d28tMTI4JTIyJTBBcXVhbnRpemVkX21vZGVsLnB1c2hfdG9faHViKGYlMjIlN0JVU0VSX0lEJTdEJTJGbGxhbWEzLThiLWludDR3by0xMjglMjIpJTBBdG9rZW5pemVyLnB1c2hfdG9faHViKGYlMjIlN0JVU0VSX0lEJTdEJTJGbGxhbWEzLThiLWludDR3by0xMjglMjIp",highlighted:`<span class="hljs-comment"># torchao &gt;= 0.15</span>
USER_ID = <span class="hljs-string">&quot;your_huggingface_user_id&quot;</span>
REPO_ID = <span class="hljs-string">&quot;llama3-8b-int4wo-128&quot;</span>
quantized_model.push_to_hub(<span class="hljs-string">f&quot;<span class="hljs-subst">{USER_ID}</span>/llama3-8b-int4wo-128&quot;</span>)
tokenizer.push_to_hub(<span class="hljs-string">f&quot;<span class="hljs-subst">{USER_ID}</span>/llama3-8b-int4wo-128&quot;</span>)`,lang:"py",wrap:!1});var D=l(h,2);n(D,{code:"JTIzJTIwdG9yY2hhbyUyMCUzQyUyMDAuMTUlMjAtJTNFJTIwdW5zYWZlJTIwc2VyaWFsaXphdGlvbiUwQWZpbGVuYW1lJTIwJTNEJTIwJTIybGxhbWEzLThiLWludDR3by0xMjglMkZweXRvcmNoX21vZGVsLmJpbiUyMiUwQXRvcmNoLnNhdmUocXVhbnRpemVkX21vZGVsLnN0YXRlX2RpY3QoKSUyQyUyMGZpbGVuYW1lKQ==",highlighted:`<span class="hljs-comment"># torchao &lt; 0.15 -&gt; unsafe serialization</span>
filename = <span class="hljs-string">&quot;llama3-8b-int4wo-128/pytorch_model.bin&quot;</span>
torch.save(quantized_model.state_dict(), filename)`,lang:"py",wrap:!1}),d(a,u)},$$slots:{default:!0}}),d(e,t)},$$slots:{default:!0}});var v=l(q,2);o(v,{title:"Loading quantized models",local:"loading-quantized-models",headingTag:"h2"});var E=l(v,4);n(E,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEludDhXZWlnaHRPbmx5Q29uZmlnJTBBJTBBcXVhbnRfY29uZmlnJTIwJTNEJTIwSW50OFdlaWdodE9ubHlDb25maWcoZ3JvdXBfc2l6ZSUzRDEyOCklMEFxdWFudGl6YXRpb25fY29uZmlnJTIwJTNEJTIwVG9yY2hBb0NvbmZpZyhxdWFudF90eXBlJTNEcXVhbnRfY29uZmlnKSUwQSUwQSUyMyUyMExvYWQlMjBhbmQlMjBxdWFudGl6ZSUyMHRoZSUyMG1vZGVsJTBBcXVhbnRpemVkX21vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUwQSUyMCUyMCUyMCUyMCUyMm1ldGEtbGxhbWElMkZMbGFtYS0zLjEtOEItSW5zdHJ1Y3QlMjIlMkMlMEElMjAlMjAlMjAlMjBkdHlwZSUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBkZXZpY2VfbWFwJTNEJTIyY3B1JTIyJTJDJTBBJTIwJTIwJTIwJTIwcXVhbnRpemF0aW9uX2NvbmZpZyUzRHF1YW50aXphdGlvbl9jb25maWclMEEpJTBBJTIzJTIwc2F2ZSUyMHRoZSUyMHF1YW50aXplZCUyMG1vZGVsJTBBb3V0cHV0X2RpciUyMCUzRCUyMCUyMmxsYW1hLTMuMS04Yi10b3JjaGFvLWludDglMjIlMEFxdWFudGl6ZWRfbW9kZWwuc2F2ZV9wcmV0cmFpbmVkKG91dHB1dF9kaXIpJTBBJTBBJTIzJTIwcmVsb2FkJTIwdGhlJTIwcXVhbnRpemVkJTIwbW9kZWwlMEFyZWxvYWRlZF9tb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjBvdXRwdXRfZGlyJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmF1dG8lMjIlMkMlMEElMjAlMjAlMjAlMjBkdHlwZSUzRHRvcmNoLmJmbG9hdDE2JTBBKSUwQXRva2VuaXplciUyMCUzRCUyMEF1dG9Ub2tlbml6ZXIuZnJvbV9wcmV0cmFpbmVkKCUyMm1ldGEtbGxhbWElMkZMbGFtYS0zLjEtOEItSW5zdHJ1Y3QlMjIpJTBBaW5wdXRfdGV4dCUyMCUzRCUyMCUyMldoYXQlMjBhcmUlMjB3ZSUyMGhhdmluZyUyMGZvciUyMGRpbm5lciUzRiUyMiUwQWlucHV0X2lkcyUyMCUzRCUyMHRva2VuaXplcihpbnB1dF90ZXh0JTJDJTIwcmV0dXJuX3RlbnNvcnMlM0QlMjJwdCUyMikudG8ocmVsb2FkZWRfbW9kZWwuZGV2aWNlLnR5cGUpJTBBJTBBb3V0cHV0JTIwJTNEJTIwcmVsb2FkZWRfbW9kZWwuZ2VuZXJhdGUoKippbnB1dF9pZHMlMkMlMjBtYXhfbmV3X3Rva2VucyUzRDEwKSUwQXByaW50KHRva2VuaXplci5kZWNvZGUob3V0cHV0JTVCMCU1RCUyQyUyMHNraXBfc3BlY2lhbF90b2tlbnMlM0RUcnVlKSklMEE=",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> Int8WeightOnlyConfig

quant_config = Int8WeightOnlyConfig(group_size=<span class="hljs-number">128</span>)
quantization_config = TorchAoConfig(quant_type=quant_config)

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;cpu&quot;</span>,
    quantization_config=quantization_config
)
<span class="hljs-comment"># save the quantized model</span>
output_dir = <span class="hljs-string">&quot;llama-3.1-8b-torchao-int8&quot;</span>
quantized_model.save_pretrained(output_dir)

<span class="hljs-comment"># reload the quantized model</span>
reloaded_model = AutoModelForCausalLM.from_pretrained(
    output_dir,
    device_map=<span class="hljs-string">&quot;auto&quot;</span>,
    dtype=torch.bfloat16
)
tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(reloaded_model.device.<span class="hljs-built_in">type</span>)

output = reloaded_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))
`,lang:"py",wrap:!1});var Y=l(E,4);n(Y,{code:"aW1wb3J0JTIwdG9yY2glMEFmcm9tJTIwdHJhbnNmb3JtZXJzJTIwaW1wb3J0JTIwVG9yY2hBb0NvbmZpZyUyQyUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQXV0b1Rva2VuaXplciUwQWZyb20lMjB0b3JjaGFvLnF1YW50aXphdGlvbiUyMGltcG9ydCUyMEludDRXZWlnaHRPbmx5Q29uZmlnJTBBZnJvbSUyMHRvcmNoYW8ucXVhbnRpemF0aW9uLnF1YW50aXplXy53b3JrZmxvd3MlMjBpbXBvcnQlMjBJbnQ0UGFja2luZ0Zvcm1hdCUwQSUwQXF1YW50X2NvbmZpZyUyMCUzRCUyMEludDRXZWlnaHRPbmx5Q29uZmlnKGdyb3VwX3NpemUlM0QxMjglMkMlMjBpbnQ0X3BhY2tpbmdfZm9ybWF0JTNESW50NFBhY2tpbmdGb3JtYXQuUExBSU5fSU5UMzIpJTBBcXVhbnRpemF0aW9uX2NvbmZpZyUyMCUzRCUyMFRvcmNoQW9Db25maWcocXVhbnRfdHlwZSUzRHF1YW50X2NvbmZpZyklMEElMEElMjMlMjBMb2FkJTIwYW5kJTIwcXVhbnRpemUlMjB0aGUlMjBtb2RlbCUwQXF1YW50aXplZF9tb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNLmZyb21fcHJldHJhaW5lZCglMEElMjAlMjAlMjAlMjAlMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4xLThCLUluc3RydWN0JTIyJTJDJTBBJTIwJTIwJTIwJTIwZHR5cGUlM0QlMjJhdXRvJTIyJTJDJTBBJTIwJTIwJTIwJTIwZGV2aWNlX21hcCUzRCUyMmNwdSUyMiUyQyUwQSUyMCUyMCUyMCUyMHF1YW50aXphdGlvbl9jb25maWclM0RxdWFudGl6YXRpb25fY29uZmlnJTBBKSUwQSUyMyUyMHNhdmUlMjB0aGUlMjBxdWFudGl6ZWQlMjBtb2RlbCUwQW91dHB1dF9kaXIlMjAlM0QlMjAlMjJsbGFtYS0zLjEtOGItdG9yY2hhby1pbnQ0LWNwdSUyMiUwQXF1YW50aXplZF9tb2RlbC5zYXZlX3ByZXRyYWluZWQob3V0cHV0X2RpciklMEElMEElMjMlMjByZWxvYWQlMjB0aGUlMjBxdWFudGl6ZWQlMjBtb2RlbCUwQXJlbG9hZGVkX21vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUwQSUyMCUyMCUyMCUyMG91dHB1dF9kaXIlMkMlMEElMjAlMjAlMjAlMjBkZXZpY2VfbWFwJTNEJTIyY3B1JTIyJTJDJTBBJTIwJTIwJTIwJTIwZHR5cGUlM0R0b3JjaC5iZmxvYXQxNiUwQSklMEF0b2tlbml6ZXIlMjAlM0QlMjBBdXRvVG9rZW5pemVyLmZyb21fcHJldHJhaW5lZCglMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4xLThCLUluc3RydWN0JTIyKSUwQWlucHV0X3RleHQlMjAlM0QlMjAlMjJXaGF0JTIwYXJlJTIwd2UlMjBoYXZpbmclMjBmb3IlMjBkaW5uZXIlM0YlMjIlMEFpbnB1dF9pZHMlMjAlM0QlMjB0b2tlbml6ZXIoaW5wdXRfdGV4dCUyQyUyMHJldHVybl90ZW5zb3JzJTNEJTIycHQlMjIpLnRvKHJlbG9hZGVkX21vZGVsLmRldmljZS50eXBlKSUwQSUwQW91dHB1dCUyMCUzRCUyMHJlbG9hZGVkX21vZGVsLmdlbmVyYXRlKCoqaW5wdXRfaWRzJTJDJTIwbWF4X25ld190b2tlbnMlM0QxMCklMEFwcmludCh0b2tlbml6ZXIuZGVjb2RlKG91dHB1dCU1QjAlNUQlMkMlMjBza2lwX3NwZWNpYWxfdG9rZW5zJTNEVHJ1ZSkpJTBB",highlighted:`<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TorchAoConfig, AutoModelForCausalLM, AutoTokenizer
<span class="hljs-keyword">from</span> torchao.quantization <span class="hljs-keyword">import</span> Int4WeightOnlyConfig
<span class="hljs-keyword">from</span> torchao.quantization.quantize_.workflows <span class="hljs-keyword">import</span> Int4PackingFormat

quant_config = Int4WeightOnlyConfig(group_size=<span class="hljs-number">128</span>, int4_packing_format=Int4PackingFormat.PLAIN_INT32)
quantization_config = TorchAoConfig(quant_type=quant_config)

<span class="hljs-comment"># Load and quantize the model</span>
quantized_model = AutoModelForCausalLM.from_pretrained(
    <span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>,
    dtype=<span class="hljs-string">&quot;auto&quot;</span>,
    device_map=<span class="hljs-string">&quot;cpu&quot;</span>,
    quantization_config=quantization_config
)
<span class="hljs-comment"># save the quantized model</span>
output_dir = <span class="hljs-string">&quot;llama-3.1-8b-torchao-int4-cpu&quot;</span>
quantized_model.save_pretrained(output_dir)

<span class="hljs-comment"># reload the quantized model</span>
reloaded_model = AutoModelForCausalLM.from_pretrained(
    output_dir,
    device_map=<span class="hljs-string">&quot;cpu&quot;</span>,
    dtype=torch.bfloat16
)
tokenizer = AutoTokenizer.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.1-8B-Instruct&quot;</span>)
input_text = <span class="hljs-string">&quot;What are we having for dinner?&quot;</span>
input_ids = tokenizer(input_text, return_tensors=<span class="hljs-string">&quot;pt&quot;</span>).to(reloaded_model.device.<span class="hljs-built_in">type</span>)

output = reloaded_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>)
<span class="hljs-built_in">print</span>(tokenizer.decode(output[<span class="hljs-number">0</span>], skip_special_tokens=<span class="hljs-literal">True</span>))
`,lang:"py",wrap:!1});var N=l(Y,2);o(N,{title:"Resources",local:"resources",headingTag:"h2"});var H=l(N,4);n(H,{code:"ZnJvbSUyMHRvcmNoLl9pbmR1Y3Rvci51dGlscyUyMGltcG9ydCUyMGRvX2JlbmNoX3VzaW5nX3Byb2ZpbGluZyUwQWZyb20lMjB0eXBpbmclMjBpbXBvcnQlMjBDYWxsYWJsZSUwQSUwQWRlZiUyMGJlbmNobWFya19mbihmdW5jJTNBJTIwQ2FsbGFibGUlMkMlMjAqYXJncyUyQyUyMCoqa3dhcmdzKSUyMC0lM0UlMjBmbG9hdCUzQSUwQSUyMCUyMCUyMCUyMCUyMiUyMiUyMlRoaW4lMjB3cmFwcGVyJTIwYXJvdW5kJTIwZG9fYmVuY2hfdXNpbmdfcHJvZmlsaW5nJTIyJTIyJTIyJTBBJTIwJTIwJTIwJTIwbm9fYXJncyUyMCUzRCUyMGxhbWJkYSUzQSUyMGZ1bmMoKmFyZ3MlMkMlMjAqKmt3YXJncyklMEElMjAlMjAlMjAlMjB0aW1lJTIwJTNEJTIwZG9fYmVuY2hfdXNpbmdfcHJvZmlsaW5nKG5vX2FyZ3MpJTBBJTIwJTIwJTIwJTIwcmV0dXJuJTIwdGltZSUyMColMjAxZTMlMEElMEFNQVhfTkVXX1RPS0VOUyUyMCUzRCUyMDEwMDAlMEFwcmludCglMjJpbnQ0d28tMTI4JTIwbW9kZWwlM0ElMjIlMkMlMjBiZW5jaG1hcmtfZm4ocXVhbnRpemVkX21vZGVsLmdlbmVyYXRlJTJDJTIwKippbnB1dF9pZHMlMkMlMjBtYXhfbmV3X3Rva2VucyUzRE1BWF9ORVdfVE9LRU5TJTJDJTIwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIpKSUwQSUwQWJmMTZfbW9kZWwlMjAlM0QlMjBBdXRvTW9kZWxGb3JDYXVzYWxMTS5mcm9tX3ByZXRyYWluZWQobW9kZWxfbmFtZSUyQyUyMGRldmljZV9tYXAlM0QlMjJhdXRvJTIyJTJDJTIwZHR5cGUlM0R0b3JjaC5iZmxvYXQxNiklMEFvdXRwdXQlMjAlM0QlMjBiZjE2X21vZGVsLmdlbmVyYXRlKCoqaW5wdXRfaWRzJTJDJTIwbWF4X25ld190b2tlbnMlM0QxMCUyQyUyMGNhY2hlX2ltcGxlbWVudGF0aW9uJTNEJTIyc3RhdGljJTIyKSUyMCUyMyUyMGF1dG8tY29tcGlsZSUwQXByaW50KCUyMmJmMTYlMjBtb2RlbCUzQSUyMiUyQyUyMGJlbmNobWFya19mbihiZjE2X21vZGVsLmdlbmVyYXRlJTJDJTIwKippbnB1dF9pZHMlMkMlMjBtYXhfbmV3X3Rva2VucyUzRE1BWF9ORVdfVE9LRU5TJTJDJTIwY2FjaGVfaW1wbGVtZW50YXRpb24lM0QlMjJzdGF0aWMlMjIpKQ==",highlighted:`<span class="hljs-keyword">from</span> torch._inductor.utils <span class="hljs-keyword">import</span> do_bench_using_profiling
<span class="hljs-keyword">from</span> typing <span class="hljs-keyword">import</span> <span class="hljs-type">Callable</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">benchmark_fn</span>(<span class="hljs-params">func: <span class="hljs-type">Callable</span>, *args, **kwargs</span>) -&gt; <span class="hljs-built_in">float</span>:
    <span class="hljs-string">&quot;&quot;&quot;Thin wrapper around do_bench_using_profiling&quot;&quot;&quot;</span>
    no_args = <span class="hljs-keyword">lambda</span>: func(*args, **kwargs)
    time = do_bench_using_profiling(no_args)
    <span class="hljs-keyword">return</span> time * <span class="hljs-number">1e3</span>

MAX_NEW_TOKENS = <span class="hljs-number">1000</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;int4wo-128 model:&quot;</span>, benchmark_fn(quantized_model.generate, **input_ids, max_new_tokens=MAX_NEW_TOKENS, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>))

bf16_model = AutoModelForCausalLM.from_pretrained(model_name, device_map=<span class="hljs-string">&quot;auto&quot;</span>, dtype=torch.bfloat16)
output = bf16_model.generate(**input_ids, max_new_tokens=<span class="hljs-number">10</span>, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>) <span class="hljs-comment"># auto-compile</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;bf16 model:&quot;</span>, benchmark_fn(bf16_model.generate, **input_ids, max_new_tokens=MAX_NEW_TOKENS, cache_implementation=<span class="hljs-string">&quot;static&quot;</span>))`,lang:"py",wrap:!1});var S=l(H,6);o(S,{title:"Issues",local:"issues",headingTag:"h2"});var L=l(S,4);$(L,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/quantization/torchao.md"}),sl(2),d(x,J),tl()}export{yl as component};
