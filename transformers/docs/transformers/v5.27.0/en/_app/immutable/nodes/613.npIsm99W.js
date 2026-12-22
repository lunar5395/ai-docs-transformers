import"../chunks/DsnmJJEf.js";import{i as dl,h as hl,C as ml,H as a,b as s,D as c,E as wl,s as Ul}from"../chunks/C-zxg7TS.js";import{p as jl,o as Jl,s as l,f as M,a as o,b as Tl,c as r,d as T,n as J,r as y}from"../chunks/DGxd7hEC.js";import{E as i}from"../chunks/4UE8NGiU.js";const ul='{"title":"Monkey patching (experimental feature)","local":"monkey-patching-experimental-feature","sections":[{"title":"Quick start","local":"quick-start","sections":[],"depth":2},{"title":"How it works","local":"how-it-works","sections":[],"depth":2},{"title":"Global registration","local":"global-registration","sections":[],"depth":2},{"title":"Pattern matching","local":"pattern-matching","sections":[],"depth":2},{"title":"Manual model construction","local":"manual-model-construction","sections":[],"depth":2},{"title":"Important notes","local":"important-notes","sections":[],"depth":2},{"title":"Troubleshooting","local":"troubleshooting","sections":[{"title":"My patch isn’t being applied","local":"my-patch-isnt-being-applied","sections":[],"depth":3},{"title":"How do I know if my patch is working?","local":"how-do-i-know-if-my-patch-is-working","sections":[],"depth":3},{"title":"Weight shape mismatch errors","local":"weight-shape-mismatch-errors","sections":[],"depth":3},{"title":"Cleaning up patches","local":"cleaning-up-patches","sections":[],"depth":3}],"depth":2},{"title":"Complete example","local":"complete-example","sections":[],"depth":2},{"title":"Recording and replaying MoE expert routing","local":"recording-and-replaying-moe-expert-routing","sections":[{"title":"Interop with vLLM","local":"interop-with-vllm","sections":[],"depth":3}],"depth":2},{"title":"API reference","local":"transformers.monkey_patching.register_patch_mapping","sections":[],"depth":2}],"depth":1}';var bl=T('<meta name="hf:doc:metadata"/>'),d=T("<p>Example:</p> <!>",1),gl=T(`<p></p> <!> <!> <p>Monkey patching allows you to replace model components globally without modifying the original model code. Once registered, patches are automatically applied when loading any model with <a href="/docs/transformers/v5.27.0/en/main_classes/model#transformers.PreTrainedModel.from_pretrained">from_pretrained()</a> or <code>~PreTrainedModel.from_config</code>. This enables you to restructure models for specific requirements like quantization compatibility, apply optimizations, or experiment with architectural variants.</p> <blockquote class="warning"><p><strong>Monkey patching should be used as a last resort</strong> when you need to change the layout and structure of a module and or its weights. For many customization and optimization needs, try using the <a href="./attention_interface">Attention interface</a>, <a href="./experts_interface">Experts interface</a>, or <a href="./kernel_doc/overview">Kernels registry</a> instead. Only use monkey patching when you need structural changes that can’t be achieved through custom forward implementations alone (e.g., for quantization library compatibility, fusing layers, or architectural experiments).</p></blockquote> <!> <p>Here’s a simple example showing how to replace a model component:</p> <!> <!> <p>Monkey patches work through a two-step process:</p> <ol><li><p><strong>Registration</strong>: Call <code>register_patch_mapping</code> to add mappings to a global registry.</p></li> <li><p><strong>Application</strong>: Patches are automatically applied during model initialization:</p> <ul><li><strong><code>from_pretrained</code> / <code>from_config</code></strong>: Patches are <strong>automatically</strong> applied via an internal context manager. No additional action needed!</li> <li><strong>Manual construction</strong> (e.g., <code>Model(config)</code>): You must use the <code>apply_patches</code> context manager manually.</li></ul></li></ol> <p>Once patches are registered, they persist and affect all subsequent model loads until you clear them with <code>clear_patch_mapping</code>.</p> <p><strong>Important limitations</strong>:</p> <ul><li>Only classes in <code>transformers</code> modeling modules are allowed to be patched (e.g., <code>LlamaAttention</code>, <code>LlamaMLP</code>).</li> <li>The mapping keys can be either exact class names or regular expression patterns (see <a href="#pattern-matching">Pattern matching</a> below).</li></ul> <!> <p>Use <code>register_patch_mapping</code> to register mappings globally:</p> <!> <!> <p>You can use regular expressions to match multiple classes with a single pattern:</p> <!> <p><strong>Important</strong>: Exact matches take precedence over patterns. If you register both <code>"LlamaAttention"</code> and <code>".*Attention"</code>, classes named <code>LlamaAttention</code> will use the exact-match replacement, while other matching classes will use the pattern-match replacement.</p> <blockquote class="warning"><p><strong>Regex patterns can silently break models.</strong> A broad pattern like <code>".*Attention"</code> will match <em>every</em> class whose name contains “Attention” — including container classes that wrap the attention you actually want to replace. For example, BERT has three attention-related classes: <code>BertSelfAttention</code> and <code>BertCrossAttention</code> (the inner attention implementations) and <code>BertAttention</code> (an outer module that <em>contains</em> one of those inner classes). Patching all three with the same custom attention layer produces a broken model because the outer <code>BertAttention</code> no longer wraps the inner one — it <em>is</em> one, eliminating expected sub-modules like <code>self</code> and <code>output</code>. Prefer narrow patterns (e.g., <code>".*SelfAttention$"</code>) or exact class names to avoid unintended matches.</p></blockquote> <p>To unregister patches, use <code>unregister_patch_mapping</code>:</p> <!> <p>To clear all registered patches, use <code>clear_patch_mapping</code>:</p> <!> <p>To view currently registered patches, use <code>get_patch_mapping</code>:</p> <!> <!> <p>The <code>apply_patches</code> context manager is only needed when you’re constructing models <strong>manually</strong> (e.g., <code>Model(config)</code>) without using <code>from_pretrained</code> or <code>from_config</code>:</p> <!> <!> <ul><li><p><strong>Weight handling</strong>: Monkey patching only replaces classes, not weights. If your patched class has a different weights layout, you’ll need to handle <a href="./weightconverter">weight conversions</a> separately to ensure compatibility with pretrained weights. See the <a href="#complete-example">Complete example</a> below for how to combine monkey patches with weight conversion mappings.</p></li> <li><p><strong>Global effect</strong>: Patches registered with <code>register_patch_mapping</code> are applied globally to all models loaded after registration. Always use <code>clear_patch_mapping</code> to clean up when done, especially in tests, notebooks, or long-running applications.</p></li> <li><p><strong>Class validation</strong>: The API automatically validates that replacement classes are <code>nn.Module</code> subclasses. If you pass an invalid class, you’ll get a clear error message.</p></li> <li><p><strong>Thread safety</strong>: All patching operations are thread-safe. You can safely register, unregister, and apply patches from multiple threads.</p></li> <li><p><strong>Matching behavior</strong>: When using exact class names, they must exactly match the original class names as they appear in the model’s source code (case-sensitive). When using regex patterns, they are matched against class names using <code>re.search()</code>.</p></li></ul> <!> <!> <p><strong>Check class name or pattern</strong>: Ensure the class name or pattern in your mapping is correct:</p> <!> <p><strong>Verify registration</strong>: Use <code>get_patch_mapping</code> to confirm your mapping is registered:</p> <!> <p><strong>Check model source</strong>: Find the exact class name in the model’s source:</p> <!> <!> <p>Inspect the loaded model to verify the patch:</p> <!> <!> <p>If your patched class has different weight shapes, register a weight conversion:</p> <!> <!> <p>Always clean up patches when you’re done to avoid affecting other code:</p> <!> <!> <p>Here’s a comprehensive example showing how to restructure both the experts and attention modules in a Mixture-of-Experts model (<code>qwen2_moe</code>) for optimization and quantization compatibility. This demonstrates:</p> <ol><li>Creating custom replacement classes that maintain the same interface</li> <li>Registering monkey patches for multiple components</li> <li>Handling weight conversions for the new structure</li></ol> <!> <!> <p>Mixture-of-Experts training workflows like RLHF need to record which experts each token was routed to during generation, then replay that exact routing in a separate training forward pass. You can build this end-to-end with the existing monkey patching and output capturing machinery — no modeling-file changes required.</p> <p>The pattern has three pieces:</p> <ol><li>A <strong>replayable router subclass</strong> that can optionally read forced expert indices from an instance attribute.</li> <li>A <strong>context manager</strong> that sets those attributes across every router before a forward pass and clears them afterwards.</li> <li>An entry in the model’s output-capture registry so <code>output_&lt;name&gt;=True</code> exposes the indices through the standard <code>@capture_outputs</code> path.</li></ol> <!> <p>Replay preserves the exact expert indices and recomputes routing scores with the current router weights, so gradients flow through the live parameters while the expert selection stays fixed. This is the minimal replay contract used by Megatron-style MoE training.</p> <!> <p>vLLM’s <code>enable_return_routed_experts=True</code> populates <code>CompletionOutput.routed_experts</code> as an <code>(seq_len, num_layers, top_k)</code> <code>np.int32</code> array. Convert it to the per-layer list this pattern expects with a single expression:</p> <!> <p>The same recipe applies to other MoE families — subclass the family’s <code>*TopKRouter</code>, match the original return contract (typically <code>(router_logits, router_scores, router_indices)</code>), and register the patch. See each model’s router class for the exact signature.</p> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Register patch mappings to enable automatic patching during model creation using <code>from_pretrained</code>, <code>from_config</code> or within the <code>apply_patches</code> context manager.</p> <p>Use this to register class replacements that will be automatically applied when loading any model.
This is useful for quantization library compatibility, structural optimizations, and architectural
experimentation. The mapping is global, can grow with multiple calls, and can be cleared entirely.</p> <!> <p>Note:
For weight conversions, use <code>~transformers.register_checkpoint_conversion_mapping</code> instead.</p></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Unregister patch mappings to disable automatic patching.</p> <p>This removes specified mappings from the global registry, preventing them from being applied
during model loading. You must provide the exact same name or pattern that was used during registration.</p> <!></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Clear all registered patch mappings.</p> <p>This removes all registered mappings from the global registry.</p> <!></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Get all registered patch mappings.</p></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Context manager to apply registered monkey patches within a block of code.</p> <p>This temporarily replaces original classes with their registered replacements during the execution of the block, and restores the original classes afterward.</p> <!></div> <!> <p></p>`,1);function Gl(tl,pl){jl(pl,!1),Jl(()=>{new URLSearchParams(window.location.search).get("fw")}),dl();var u=gl();hl("xt7dkv",n=>{var p=bl();Ul(p,"content",ul),o(n,p)});var b=l(M(u),2);ml(b,{containerStyle:"float: inline-end; margin-inline-start: 10px; display: inline-flex; position: relative; z-index: 10;"});var g=l(b,2);a(g,{title:"Monkey patching (experimental feature)",local:"monkey-patching-experimental-feature",headingTag:"h1"});var Z=l(g,6);a(Z,{title:"Quick start",local:"quick-start",headingTag:"h2"});var I=l(Z,4);s(I,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTBBZnJvbSUyMHRyYW5zZm9ybWVycy5tb2RlbHMubGxhbWEubW9kZWxpbmdfbGxhbWElMjBpbXBvcnQlMjBMbGFtYUF0dGVudGlvbiUwQWZyb20lMjB0cmFuc2Zvcm1lcnMubW9ua2V5X3BhdGNoaW5nJTIwaW1wb3J0JTIwcmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyUwQSUwQSUwQSUyMyUyMERlZmluZSUyMHlvdXIlMjByZXBsYWNlbWVudCUyMGNsYXNzJTIwKG11c3QlMjBpbmhlcml0JTIwZnJvbSUyMG5uLk1vZHVsZSklMEFjbGFzcyUyMEN1c3RvbUxsYW1hQXR0ZW50aW9uKExsYW1hQXR0ZW50aW9uKSUzQSUwQSUyMCUyMCUyMCUyMGRlZiUyMGZvcndhcmQoc2VsZiUyQyUyMCphcmdzJTJDJTIwKiprd2FyZ3MpJTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIzJTIwWW91ciUyMGN1c3RvbSUyMGltcGxlbWVudGF0aW9uJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwcHJpbnQoJTIyVXNpbmclMjBjdXN0b20lMjBhdHRlbnRpb24hJTIyKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHJldHVybiUyMHN1cGVyKCkuZm9yd2FyZCgqYXJncyUyQyUyMCoqa3dhcmdzKSUwQSUwQSUwQSUyMyUyMFJlZ2lzdGVyJTIwdGhlJTIwcGF0Y2glMjBnbG9iYWxseSUyMChvbmx5JTIwYXBwbGllcyUyMHRvJTIwdHJhbnNmb3JtZXJzJTIwbW9kZWxpbmclMjBtb2R1bGVzKSUwQXJlZ2lzdGVyX3BhdGNoX21hcHBpbmcobWFwcGluZyUzRCU3QiUyMkxsYW1hQXR0ZW50aW9uJTIyJTNBJTIwQ3VzdG9tTGxhbWFBdHRlbnRpb24lN0QpJTBBJTBBJTIzJTIwTG9hZCUyMGElMjBtb2RlbCUyMC0lMjB0aGUlMjBwYXRjaCUyMGlzJTIwYXV0b21hdGljYWxseSUyMGFwcGxpZWQlMjBkdXJpbmclMjBpbml0aWFsaXphdGlvbiUwQW1vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUyMm1ldGEtbGxhbWElMkZMbGFtYS0zLjItMUIlMjIpJTBBJTBBJTIzJTIwQWxsJTIwTGxhbWFBdHRlbnRpb24lMjBsYXllcnMlMjBpbiUyMHRoZSUyMG1vZGVsJTIwYXJlJTIwbm93JTIwQ3VzdG9tTGxhbWFBdHRlbnRpb24lMjBpbnN0YW5jZXMlMEFwcmludCh0eXBlKG1vZGVsLm1vZGVsLmxheWVycyU1QjAlNUQuc2VsZl9hdHRuKSklMjAlMjAlMjMlMjAlM0NjbGFzcyUyMCdfX21haW5fXy5DdXN0b21MbGFtYUF0dGVudGlvbiclM0U=",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoModelForCausalLM
<span class="hljs-keyword">from</span> transformers.models.llama.modeling_llama <span class="hljs-keyword">import</span> LlamaAttention
<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping


<span class="hljs-comment"># Define your replacement class (must inherit from nn.Module)</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">CustomLlamaAttention</span>(<span class="hljs-title class_ inherited__">LlamaAttention</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">forward</span>(<span class="hljs-params">self, *args, **kwargs</span>):
        <span class="hljs-comment"># Your custom implementation</span>
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Using custom attention!&quot;</span>)
        <span class="hljs-keyword">return</span> <span class="hljs-built_in">super</span>().forward(*args, **kwargs)


<span class="hljs-comment"># Register the patch globally (only applies to transformers modeling modules)</span>
register_patch_mapping(mapping={<span class="hljs-string">&quot;LlamaAttention&quot;</span>: CustomLlamaAttention})

<span class="hljs-comment"># Load a model - the patch is automatically applied during initialization</span>
model = AutoModelForCausalLM.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.2-1B&quot;</span>)

<span class="hljs-comment"># All LlamaAttention layers in the model are now CustomLlamaAttention instances</span>
<span class="hljs-built_in">print</span>(<span class="hljs-built_in">type</span>(model.model.layers[<span class="hljs-number">0</span>].self_attn))  <span class="hljs-comment"># &lt;class &#x27;__main__.CustomLlamaAttention&#x27;&gt;</span>`,lang:"python",wrap:!1});var B=l(I,2);a(B,{title:"How it works",local:"how-it-works",headingTag:"h2"});var C=l(B,12);a(C,{title:"Global registration",local:"global-registration",headingTag:"h2"});var G=l(C,4);s(G,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjByZWdpc3Rlcl9wYXRjaF9tYXBwaW5nJTBBJTBBJTIzJTIwUmVnaXN0ZXIlMjBhJTIwc2luZ2xlJTIwcGF0Y2glMEFyZWdpc3Rlcl9wYXRjaF9tYXBwaW5nKCUwQSUyMCUyMCUyMCUyMG1hcHBpbmclM0QlN0IlMjJRd2VuMk1vZUV4cGVydHMlMjIlM0ElMjBTZXF1ZW50aWFsRXhwZXJ0cyU3RCUwQSklMEElMEElMjMlMjBSZWdpc3RlciUyMG11bHRpcGxlJTIwcGF0Y2hlcyUyMGF0JTIwb25jZSUwQXJlZ2lzdGVyX3BhdGNoX21hcHBpbmcoJTBBJTIwJTIwJTIwJTIwbWFwcGluZyUzRCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMlF3ZW4yTW9lRXhwZXJ0cyUyMiUzQSUyMFNlcXVlbnRpYWxFeHBlcnRzJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIyUXdlbjJNb2VBdHRlbnRpb24lMjIlM0ElMjBDdXN0b21BdHRlbnRpb24lMkMlMEElMjAlMjAlMjAlMjAlN0QlMkMlMEElMjAlMjAlMjAlMjAlMjMlMjBPdmVyd3JpdGUlMjBleGlzdGluZyUyMHBhdGNoZXMlMjBpZiUyMHRoZXklMjBleGlzdCUwQSUyMCUyMCUyMCUyMG92ZXJ3cml0ZSUzRFRydWUlMkMlMEEp",highlighted:`<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping

<span class="hljs-comment"># Register a single patch</span>
register_patch_mapping(
    mapping={<span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>: SequentialExperts}
)

<span class="hljs-comment"># Register multiple patches at once</span>
register_patch_mapping(
    mapping={
        <span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>: SequentialExperts,
        <span class="hljs-string">&quot;Qwen2MoeAttention&quot;</span>: CustomAttention,
    },
    <span class="hljs-comment"># Overwrite existing patches if they exist</span>
    overwrite=<span class="hljs-literal">True</span>,
)`,lang:"python",wrap:!1});var _=l(G,2);a(_,{title:"Pattern matching",local:"pattern-matching",headingTag:"h2"});var X=l(_,4);s(X,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjByZWdpc3Rlcl9wYXRjaF9tYXBwaW5nJTBBJTBBJTIzJTIwTWF0Y2glMjBhbGwlMjBjbGFzc2VzJTIwY29udGFpbmluZyUyMCUyMkF0dGVudGlvbiUyMiUwQXJlZ2lzdGVyX3BhdGNoX21hcHBpbmcoJTBBJTIwJTIwJTIwJTIwbWFwcGluZyUzRCU3QiUyMi4qQXR0ZW50aW9uJTIyJTNBJTIwQ3VzdG9tQXR0ZW50aW9uJTdEJTBBKSUwQSUwQSUyMyUyME1vcmUlMjBleGFtcGxlcyUwQXJlZ2lzdGVyX3BhdGNoX21hcHBpbmcoJTBBJTIwJTIwJTIwJTIwbWFwcGluZyUzRCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMi4qTW9lRXhwZXJ0cyUyNCUyMiUzQSUyMEN1c3RvbUV4cGVydHMlMkMlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjMlMjBFbmRzJTIwd2l0aCUyMCUyMk1vZUV4cGVydHMlMjIlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjIlNUVMbGFtYSU1QyU1Q2QlMkJBdHRlbnRpb24lMjQlMjIlM0ElMjBDdXN0b21BdHRlbnRpb24lMkMlMjAlMjAlMjMlMjBMbGFtYTJBdHRlbnRpb24lMkMlMjBMbGFtYTNBdHRlbnRpb24lMkMlMjBldGMuJTBBJTIwJTIwJTIwJTIwJTdEJTBBKQ==",highlighted:`<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping

<span class="hljs-comment"># Match all classes containing &quot;Attention&quot;</span>
register_patch_mapping(
    mapping={<span class="hljs-string">&quot;.*Attention&quot;</span>: CustomAttention}
)

<span class="hljs-comment"># More examples</span>
register_patch_mapping(
    mapping={
        <span class="hljs-string">&quot;.*MoeExperts$&quot;</span>: CustomExperts,           <span class="hljs-comment"># Ends with &quot;MoeExperts&quot;</span>
        <span class="hljs-string">&quot;^Llama\\\\d+Attention$&quot;</span>: CustomAttention,  <span class="hljs-comment"># Llama2Attention, Llama3Attention, etc.</span>
    }
)`,lang:"python",wrap:!1});var W=l(X,8);s(W,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjB1bnJlZ2lzdGVyX3BhdGNoX21hcHBpbmclMEElMEElMjMlMjBVbnJlZ2lzdGVyJTIwYSUyMHNpbmdsZSUyMHBhdGNoJTIwKHVzZSUyMGV4YWN0JTIwbmFtZSUyMG9yJTIwcGF0dGVybiUyMGZyb20lMjByZWdpc3RyYXRpb24pJTBBdW5yZWdpc3Rlcl9wYXRjaF9tYXBwaW5nKGtleXMlM0QlNUIlMjJRd2VuMk1vZUV4cGVydHMlMjIlNUQpJTBBJTBBJTIzJTIwVW5yZWdpc3RlciUyMG11bHRpcGxlJTIwcGF0Y2hlcyUyMGF0JTIwb25jZSUwQXVucmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyhrZXlzJTNEJTVCJTIyUXdlbjJNb2VFeHBlcnRzJTIyJTJDJTIwJTIyUXdlbjJNb2VBdHRlbnRpb24lMjIlNUQpJTBBJTBBJTIzJTIwVW5yZWdpc3RlciUyMGElMjBwYXR0ZXJuJTBBdW5yZWdpc3Rlcl9wYXRjaF9tYXBwaW5nKGtleXMlM0QlNUIlMjIuKkF0dGVudGlvbiUyMiU1RCk=",highlighted:`<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> unregister_patch_mapping

<span class="hljs-comment"># Unregister a single patch (use exact name or pattern from registration)</span>
unregister_patch_mapping(keys=[<span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>])

<span class="hljs-comment"># Unregister multiple patches at once</span>
unregister_patch_mapping(keys=[<span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>, <span class="hljs-string">&quot;Qwen2MoeAttention&quot;</span>])

<span class="hljs-comment"># Unregister a pattern</span>
unregister_patch_mapping(keys=[<span class="hljs-string">&quot;.*Attention&quot;</span>])`,lang:"python",wrap:!1});var f=l(W,4);s(f,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjBjbGVhcl9wYXRjaF9tYXBwaW5nJTBBJTBBY2xlYXJfcGF0Y2hfbWFwcGluZygp",highlighted:`<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> clear_patch_mapping

clear_patch_mapping()`,lang:"python",wrap:!1});var R=l(f,4);s(R,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjBnZXRfcGF0Y2hfbWFwcGluZyUwQSUwQWN1cnJlbnRfcGF0Y2hlcyUyMCUzRCUyMGdldF9wYXRjaF9tYXBwaW5nKCklMEFwcmludChjdXJyZW50X3BhdGNoZXMp",highlighted:`<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> get_patch_mapping

current_patches = get_patch_mapping()
<span class="hljs-built_in">print</span>(current_patches)`,lang:"python",wrap:!1});var k=l(R,2);a(k,{title:"Manual model construction",local:"manual-model-construction",headingTag:"h2"});var V=l(k,4);s(V,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMExsYW1hTW9kZWwlMkMlMjBMbGFtYUNvbmZpZyUwQWZyb20lMjB0cmFuc2Zvcm1lcnMubW9ua2V5X3BhdGNoaW5nJTIwaW1wb3J0JTIwcmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyUyQyUyMGFwcGx5X3BhdGNoZXMlMEElMEElMjMlMjBSZWdpc3RlciUyMHBhdGNoJTIwZ2xvYmFsbHklMEFyZWdpc3Rlcl9wYXRjaF9tYXBwaW5nKG1hcHBpbmclM0QlN0IlMjJMbGFtYUF0dGVudGlvbiUyMiUzQSUyMEN1c3RvbUF0dGVudGlvbiU3RCklMEElMEElMjMlMjBGb3IlMjBtYW51YWwlMjBjb25zdHJ1Y3Rpb24lMkMlMjB5b3UlMjBuZWVkJTIwdGhlJTIwY29udGV4dCUyMG1hbmFnZXIlMEF3aXRoJTIwYXBwbHlfcGF0Y2hlcygpJTNBJTBBJTIwJTIwJTIwJTIwbW9kZWwlMjAlM0QlMjBMbGFtYU1vZGVsKExsYW1hQ29uZmlnKCkpJTIwJTIwJTIzJTIwVXNlcyUyMEN1c3RvbUF0dGVudGlvbiUwQSUwQSUyMyUyMFdpdGhvdXQlMjB0aGUlMjBjb250ZXh0JTIwbWFuYWdlciUyQyUyMG1hbnVhbCUyMGNvbnN0cnVjdGlvbiUyMHVzZXMlMjBvcmlnaW5hbCUyMGNsYXNzZXMlMEFtb2RlbCUyMCUzRCUyMExsYW1hTW9kZWwoTGxhbWFDb25maWcoKSklMjAlMjAlMjMlMjBVc2VzJTIwTGxhbWFBdHRlbnRpb24lMEElMEElMjMlMjBCdXQlMjBmcm9tX3ByZXRyYWluZWQlMjBhbmQlMjBmcm9tX2NvbmZpZyUyMHdpbGwlMjBhbHdheXMlMjBhcHBseSUyMHJlZ2lzdGVyZWQlMjBwYXRjaGVzJTBBbW9kZWwlMjAlM0QlMjBMbGFtYU1vZGVsLmZyb21fcHJldHJhaW5lZCglMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4yLTFCJTIyKSUyMCUyMCUyMyUyMFVzZXMlMjBDdXN0b21BdHRlbnRpb24=",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> LlamaModel, LlamaConfig
<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping, apply_patches

<span class="hljs-comment"># Register patch globally</span>
register_patch_mapping(mapping={<span class="hljs-string">&quot;LlamaAttention&quot;</span>: CustomAttention})

<span class="hljs-comment"># For manual construction, you need the context manager</span>
<span class="hljs-keyword">with</span> apply_patches():
    model = LlamaModel(LlamaConfig())  <span class="hljs-comment"># Uses CustomAttention</span>

<span class="hljs-comment"># Without the context manager, manual construction uses original classes</span>
model = LlamaModel(LlamaConfig())  <span class="hljs-comment"># Uses LlamaAttention</span>

<span class="hljs-comment"># But from_pretrained and from_config will always apply registered patches</span>
model = LlamaModel.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.2-1B&quot;</span>)  <span class="hljs-comment"># Uses CustomAttention</span>`,lang:"python",wrap:!1});var A=l(V,2);a(A,{title:"Important notes",local:"important-notes",headingTag:"h2"});var v=l(A,4);a(v,{title:"Troubleshooting",local:"troubleshooting",headingTag:"h2"});var Q=l(v,2);a(Q,{title:"My patch isn’t being applied",local:"my-patch-isnt-being-applied",headingTag:"h3"});var F=l(Q,4);s(F,{code:"JTIzJTIwRm9yJTIwZXhhY3QlMjBuYW1lcyUyMC0lMjBtdXN0JTIwbWF0Y2glMjBleGFjdGx5JTIwKGNhc2Utc2Vuc2l0aXZlKSUwQXJlZ2lzdGVyX3BhdGNoX21hcHBpbmcobWFwcGluZyUzRCU3QiUyMkxsYW1hQXR0ZW50aW9uJTIyJTNBJTIwQ3VzdG9tQXR0ZW50aW9uJTdEKSUwQSUwQSUyMyUyMEZvciUyMHBhdHRlcm5zJTIwLSUyMHVzZSUyMHZhbGlkJTIwcmVnZXglMEFyZWdpc3Rlcl9wYXRjaF9tYXBwaW5nKG1hcHBpbmclM0QlN0IlMjIuKkF0dGVudGlvbiUyMiUzQSUyMEN1c3RvbUF0dGVudGlvbiU3RCk=",highlighted:`<span class="hljs-comment"># For exact names - must match exactly (case-sensitive)</span>
register_patch_mapping(mapping={<span class="hljs-string">&quot;LlamaAttention&quot;</span>: CustomAttention})

<span class="hljs-comment"># For patterns - use valid regex</span>
register_patch_mapping(mapping={<span class="hljs-string">&quot;.*Attention&quot;</span>: CustomAttention})`,lang:"python",wrap:!1});var E=l(F,4);s(E,{code:"cHJpbnQoZ2V0X3BhdGNoX21hcHBpbmcoKSklMEElMjMlMjBTaG93cyUyMGFsbCUyMHJlZ2lzdGVyZWQlMjBtYXBwaW5ncyUzQSUyMCU3QidMbGFtYUF0dGVudGlvbiclM0ElMjAlM0NjbGFzcyUyMCdDdXN0b21BdHRlbnRpb24nJTNFJTJDJTIwJy4qTUxQJyUzQSUyMCUzQ2NsYXNzJTIwJ0N1c3RvbU1MUCclM0UlN0Q=",highlighted:`<span class="hljs-built_in">print</span>(get_patch_mapping())
<span class="hljs-comment"># Shows all registered mappings: {&#x27;LlamaAttention&#x27;: &lt;class &#x27;CustomAttention&#x27;&gt;, &#x27;.*MLP&#x27;: &lt;class &#x27;CustomMLP&#x27;&gt;}</span>`,lang:"python",wrap:!1});var N=l(E,4);s(N,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5tb2RlbHMubGxhbWElMjBpbXBvcnQlMjBtb2RlbGluZ19sbGFtYSUwQXByaW50KGRpcihtb2RlbGluZ19sbGFtYSkpJTIwJTIwJTIzJTIwTG9vayUyMGZvciUyMHRoZSUyMGNsYXNzJTIwbmFtZQ==",highlighted:`<span class="hljs-keyword">from</span> transformers.models.llama <span class="hljs-keyword">import</span> modeling_llama
<span class="hljs-built_in">print</span>(<span class="hljs-built_in">dir</span>(modeling_llama))  <span class="hljs-comment"># Look for the class name</span>`,lang:"python",wrap:!1});var Y=l(N,2);a(Y,{title:"How do I know if my patch is working?",local:"how-do-i-know-if-my-patch-is-working",headingTag:"h3"});var z=l(Y,4);s(z,{code:"bW9kZWwlMjAlM0QlMjBBdXRvTW9kZWxGb3JDYXVzYWxMTS5mcm9tX3ByZXRyYWluZWQoJTIybWV0YS1sbGFtYSUyRkxsYW1hLTMuMi0xQiUyMiklMEElMEElMjMlMjBDaGVjayUyMHRoZSUyMHR5cGUlMjBvZiUyMGElMjBzcGVjaWZpYyUyMG1vZHVsZSUwQXByaW50KHR5cGUobW9kZWwubW9kZWwubGF5ZXJzJTVCMCU1RC5zZWxmX2F0dG4pKSUyMCUyMCUyMyUyMFNob3VsZCUyMHNob3clMjB5b3VyJTIwY3VzdG9tJTIwY2xhc3MlMEElMEElMjMlMjBPciUyMGl0ZXJhdGUlMjB0aHJvdWdoJTIwYWxsJTIwbW9kdWxlcyUwQWZvciUyMG5hbWUlMkMlMjBtb2R1bGUlMjBpbiUyMG1vZGVsLm5hbWVkX21vZHVsZXMoKSUzQSUwQSUyMCUyMCUyMCUyMGlmJTIwJ2F0dGVudGlvbiclMjBpbiUyMG5hbWUubG93ZXIoKSUzQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHByaW50KGYlMjIlN0JuYW1lJTdEJTNBJTIwJTdCdHlwZShtb2R1bGUpJTdEJTIyKQ==",highlighted:`model = AutoModelForCausalLM.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.2-1B&quot;</span>)

<span class="hljs-comment"># Check the type of a specific module</span>
<span class="hljs-built_in">print</span>(<span class="hljs-built_in">type</span>(model.model.layers[<span class="hljs-number">0</span>].self_attn))  <span class="hljs-comment"># Should show your custom class</span>

<span class="hljs-comment"># Or iterate through all modules</span>
<span class="hljs-keyword">for</span> name, module <span class="hljs-keyword">in</span> model.named_modules():
    <span class="hljs-keyword">if</span> <span class="hljs-string">&#x27;attention&#x27;</span> <span class="hljs-keyword">in</span> name.lower():
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{name}</span>: <span class="hljs-subst">{<span class="hljs-built_in">type</span>(module)}</span>&quot;</span>)`,lang:"python",wrap:!1});var x=l(z,2);a(x,{title:"Weight shape mismatch errors",local:"weight-shape-mismatch-errors",headingTag:"h3"});var S=l(x,4);s(S,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5jb252ZXJzaW9uX21hcHBpbmclMjBpbXBvcnQlMjByZWdpc3Rlcl9jaGVja3BvaW50X2NvbnZlcnNpb25fbWFwcGluZyUyQyUyMFdlaWdodENvbnZlcnRlciUwQWZyb20lMjB0cmFuc2Zvcm1lcnMubW9ua2V5X3BhdGNoaW5nJTIwaW1wb3J0JTIwcmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyUwQSUwQXJlZ2lzdGVyX3BhdGNoX21hcHBpbmcoJTBBJTIwJTIwJTIwJTIwbWFwcGluZyUzRCU3QiUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMkxsYW1hQXR0ZW50aW9uJTIyJTNBJTIwTGxhbWFGdXNlZEF0dGVudGlvbiUyQyUwQSUyMCUyMCUyMCUyMCU3RCUwQSklMEElMEFyZWdpc3Rlcl9jaGVja3BvaW50X2NvbnZlcnNpb25fbWFwcGluZyglMEElMjAlMjAlMjAlMjBtb2RlbF90eXBlX29yX2NsYXNzX25hbWUlM0QlMjJsbGFtYSUyMiUyQyUwQSUyMCUyMCUyMCUyMG1hcHBpbmclM0QlNUIlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBXZWlnaHRDb252ZXJ0ZXIoJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc291cmNlX3BhdHRlcm5zJTNEJTVCJTIycV9wcm9qJTIyJTJDJTIwJTIya19wcm9qJTIyJTJDJTIwJTIydl9wcm9qJTIyJTVEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwdGFyZ2V0X3BhdHRlcm5zJTNEJTVCJTIycWt2X3Byb2olMjIlNUQlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBvcGVyYXRpb25zJTNEJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwQ29uY2F0ZW5hdGUoZGltJTNEMCklMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlNUQlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjApJTBBJTIwJTIwJTIwJTIwJTVEJTJDJTBBJTIwJTIwJTIwJTIwb3ZlcndyaXRlJTNEVHJ1ZSUyQyUwQSk=",highlighted:`<span class="hljs-keyword">from</span> transformers.conversion_mapping <span class="hljs-keyword">import</span> register_checkpoint_conversion_mapping, WeightConverter
<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping

register_patch_mapping(
    mapping={
        <span class="hljs-string">&quot;LlamaAttention&quot;</span>: LlamaFusedAttention,
    }
)

register_checkpoint_conversion_mapping(
    model_type_or_class_name=<span class="hljs-string">&quot;llama&quot;</span>,
    mapping=[
        WeightConverter(
            source_patterns=[<span class="hljs-string">&quot;q_proj&quot;</span>, <span class="hljs-string">&quot;k_proj&quot;</span>, <span class="hljs-string">&quot;v_proj&quot;</span>],
            target_patterns=[<span class="hljs-string">&quot;qkv_proj&quot;</span>],
            operations=[
                Concatenate(dim=<span class="hljs-number">0</span>),
            ],
        )
    ],
    overwrite=<span class="hljs-literal">True</span>,
)`,lang:"python",wrap:!1});var H=l(S,2);a(H,{title:"Cleaning up patches",local:"cleaning-up-patches",headingTag:"h3"});var q=l(H,4);s(q,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjByZWdpc3Rlcl9wYXRjaF9tYXBwaW5nJTJDJTIwY2xlYXJfcGF0Y2hfbWFwcGluZyUwQSUwQXRyeSUzQSUwQSUyMCUyMCUyMCUyMHJlZ2lzdGVyX3BhdGNoX21hcHBpbmcobWFwcGluZyUzRCU3QiUyMkxsYW1hQXR0ZW50aW9uJTIyJTNBJTIwQ3VzdG9tQXR0ZW50aW9uJTdEKSUwQSUyMCUyMCUyMCUyMG1vZGVsJTIwJTNEJTIwQXV0b01vZGVsRm9yQ2F1c2FsTE0uZnJvbV9wcmV0cmFpbmVkKCUyMm1ldGEtbGxhbWElMkZMbGFtYS0yLTdiLWNoYXQtaGYlMjIpJTBBJTIwJTIwJTIwJTIwJTIzJTIwLi4uJTIwdXNlJTIwbW9kZWwlMjAuLi4lMEFmaW5hbGx5JTNBJTBBJTIwJTIwJTIwJTIwY2xlYXJfcGF0Y2hfbWFwcGluZygpJTIwJTIwJTIzJTIwQWx3YXlzJTIwY2xlYW4lMjB1cA==",highlighted:`<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping, clear_patch_mapping

<span class="hljs-keyword">try</span>:
    register_patch_mapping(mapping={<span class="hljs-string">&quot;LlamaAttention&quot;</span>: CustomAttention})
    model = AutoModelForCausalLM.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-2-7b-chat-hf&quot;</span>)
    <span class="hljs-comment"># ... use model ...</span>
<span class="hljs-keyword">finally</span>:
    clear_patch_mapping()  <span class="hljs-comment"># Always clean up</span>`,lang:"python",wrap:!1});var L=l(q,2);a(L,{title:"Complete example",local:"complete-example",headingTag:"h2"});var K=l(L,6);s(K,{code:"ZnJvbSUyMHR5cGluZyUyMGltcG9ydCUyMFVucGFjayUwQSUwQWltcG9ydCUyMHRvcmNoJTBBaW1wb3J0JTIwdG9yY2gubm4lMjBhcyUyMG5uJTBBJTBBZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTJDJTIwQ29uY2F0ZW5hdGUlMkMlMjBXZWlnaHRDb252ZXJ0ZXIlMEFmcm9tJTIwdHJhbnNmb3JtZXJzLmFjdGl2YXRpb25zJTIwaW1wb3J0JTIwQUNUMkZOJTBBZnJvbSUyMHRyYW5zZm9ybWVycy5jYWNoZV91dGlscyUyMGltcG9ydCUyMENhY2hlJTBBZnJvbSUyMHRyYW5zZm9ybWVycy5jb252ZXJzaW9uX21hcHBpbmclMjBpbXBvcnQlMjByZWdpc3Rlcl9jaGVja3BvaW50X2NvbnZlcnNpb25fbWFwcGluZyUwQWZyb20lMjB0cmFuc2Zvcm1lcnMuaW50ZWdyYXRpb25zLnNkcGFfYXR0ZW50aW9uJTIwaW1wb3J0JTIwc2RwYV9hdHRlbnRpb25fZm9yd2FyZCUwQWZyb20lMjB0cmFuc2Zvcm1lcnMubW9kZWxzLnF3ZW4yX21vZS5tb2RlbGluZ19xd2VuMl9tb2UlMjBpbXBvcnQlMjBhcHBseV9yb3RhcnlfcG9zX2VtYiUwQWZyb20lMjB0cmFuc2Zvcm1lcnMubW9ua2V5X3BhdGNoaW5nJTIwaW1wb3J0JTIwcmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyUwQWZyb20lMjB0cmFuc2Zvcm1lcnMudXRpbHMuZ2VuZXJpYyUyMGltcG9ydCUyMFRyYW5zZm9ybWVyc0t3YXJncyUwQSUwQSUwQWNsYXNzJTIwTW9lTUxQKG5uLk1vZHVsZSklM0ElMEElMjAlMjAlMjAlMjBkZWYlMjBfX2luaXRfXyhzZWxmJTJDJTIwY29uZmlnKSUzQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHN1cGVyKCkuX19pbml0X18oKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYuY29uZmlnJTIwJTNEJTIwY29uZmlnJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc2VsZi5udW1fZXhwZXJ0cyUyMCUzRCUyMGNvbmZpZy5udW1fZXhwZXJ0cyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYuaGlkZGVuX3NpemUlMjAlM0QlMjBjb25maWcuaGlkZGVuX3NpemUlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBzZWxmLmludGVybWVkaWF0ZV9zaXplJTIwJTNEJTIwY29uZmlnLm1vZV9pbnRlcm1lZGlhdGVfc2l6ZSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYuZ2F0ZV9wcm9qJTIwJTNEJTIwbm4uTGluZWFyKHNlbGYuaGlkZGVuX3NpemUlMkMlMjBzZWxmLmludGVybWVkaWF0ZV9zaXplJTJDJTIwYmlhcyUzREZhbHNlKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYudXBfcHJvaiUyMCUzRCUyMG5uLkxpbmVhcihzZWxmLmhpZGRlbl9zaXplJTJDJTIwc2VsZi5pbnRlcm1lZGlhdGVfc2l6ZSUyQyUyMGJpYXMlM0RGYWxzZSklMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBzZWxmLmRvd25fcHJvaiUyMCUzRCUyMG5uLkxpbmVhcihzZWxmLmludGVybWVkaWF0ZV9zaXplJTJDJTIwc2VsZi5oaWRkZW5fc2l6ZSUyQyUyMGJpYXMlM0RGYWxzZSklMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBzZWxmLmFjdF9mbiUyMCUzRCUyMEFDVDJGTiU1QmNvbmZpZy5oaWRkZW5fYWN0JTVEJTBBJTBBJTIwJTIwJTIwJTIwZGVmJTIwZm9yd2FyZChzZWxmJTJDJTIweCklM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBkb3duX3Byb2olMjAlM0QlMjBzZWxmLmRvd25fcHJvaihzZWxmLmFjdF9mbihzZWxmLmdhdGVfcHJvaih4KSklMjAqJTIwc2VsZi51cF9wcm9qKHgpKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHJldHVybiUyMGRvd25fcHJvaiUwQSUwQSUwQSUyMyUyMEFkYXB0ZWQlMjBmcm9tJTIwdGhlJTIwb3JpZ2luYWwlMjBRd2VuMk1vZUV4cGVydHMlMEFjbGFzcyUyME1vZHVsZUxpc3RFeHBlcnRzKG5uLk1vZHVsZUxpc3QpJTNBJTBBJTIwJTIwJTIwJTIwZGVmJTIwX19pbml0X18oc2VsZiUyQyUyMGNvbmZpZyklM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBzdXBlcigpLl9faW5pdF9fKCklMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBzZWxmLmNvbmZpZyUyMCUzRCUyMGNvbmZpZyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYubnVtX2V4cGVydHMlMjAlM0QlMjBjb25maWcubnVtX2V4cGVydHMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBmb3IlMjBfJTIwaW4lMjByYW5nZShzZWxmLm51bV9leHBlcnRzKSUzQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYuYXBwZW5kKE1vZU1MUChjb25maWcpKSUwQSUwQSUyMCUyMCUyMCUyMGRlZiUyMGZvcndhcmQoJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc2VsZiUyQyUyMGhpZGRlbl9zdGF0ZXMlM0ElMjB0b3JjaC5UZW5zb3IlMkMlMjB0b3Bfa19pbmRleCUzQSUyMHRvcmNoLlRlbnNvciUyQyUyMHRvcF9rX3dlaWdodHMlM0ElMjB0b3JjaC5UZW5zb3IlMEElMjAlMjAlMjAlMjApJTIwLSUzRSUyMHRvcmNoLlRlbnNvciUzQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGZpbmFsX2hpZGRlbl9zdGF0ZXMlMjAlM0QlMjB0b3JjaC56ZXJvc19saWtlKGhpZGRlbl9zdGF0ZXMpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwd2l0aCUyMHRvcmNoLm5vX2dyYWQoKSUzQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGV4cGVydF9tYXNrJTIwJTNEJTIwdG9yY2gubm4uZnVuY3Rpb25hbC5vbmVfaG90KHRvcF9rX2luZGV4JTJDJTIwbnVtX2NsYXNzZXMlM0RzZWxmLm51bV9leHBlcnRzKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGV4cGVydF9tYXNrJTIwJTNEJTIwZXhwZXJ0X21hc2sucGVybXV0ZSgyJTJDJTIwMSUyQyUyMDApJTBBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwZm9yJTIwZXhwZXJ0X2lkeCUyMGluJTIwcmFuZ2Uoc2VsZi5udW1fZXhwZXJ0cyklM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjB0b3Bfa19wb3MlMkMlMjB0b2tlbl9pZHglMjAlM0QlMjB0b3JjaC53aGVyZShleHBlcnRfbWFzayU1QmV4cGVydF9pZHglNUQpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwY3VycmVudF9zdGF0ZSUyMCUzRCUyMGhpZGRlbl9zdGF0ZXMlNUJ0b2tlbl9pZHglNUQlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBjdXJyZW50X2hpZGRlbl9zdGF0ZXMlMjAlM0QlMjBzZWxmJTVCZXhwZXJ0X2lkeCU1RChjdXJyZW50X3N0YXRlKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGN1cnJlbnRfaGlkZGVuX3N0YXRlcyUyMCUzRCUyMGN1cnJlbnRfaGlkZGVuX3N0YXRlcyUyMColMjB0b3Bfa193ZWlnaHRzJTVCdG9rZW5faWR4JTJDJTIwdG9wX2tfcG9zJTJDJTIwTm9uZSU1RCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGZpbmFsX2hpZGRlbl9zdGF0ZXMuaW5kZXhfYWRkXygwJTJDJTIwdG9rZW5faWR4JTJDJTIwY3VycmVudF9oaWRkZW5fc3RhdGVzLnRvKGZpbmFsX2hpZGRlbl9zdGF0ZXMuZHR5cGUpKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHJldHVybiUyMGZpbmFsX2hpZGRlbl9zdGF0ZXMlMEElMEElMEElMjMlMjBBZGFwdGVkJTIwZnJvbSUyMHRoZSUyMG9yaWdpbmFsJTIwUXdlbjJNb2VBdHRlbnRpb24lMEFjbGFzcyUyMEZ1c2VkUUtWQXR0ZW50aW9uKG5uLk1vZHVsZSklM0ElMEElMjAlMjAlMjAlMjBkZWYlMjBfX2luaXRfXyhzZWxmJTJDJTIwY29uZmlnJTJDJTIwbGF5ZXJfaWR4JTNBJTIwaW50KSUzQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHN1cGVyKCkuX19pbml0X18oKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYuY29uZmlnJTIwJTNEJTIwY29uZmlnJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc2VsZi5sYXllcl9pZHglMjAlM0QlMjBsYXllcl9pZHglMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBzZWxmLmhlYWRfZGltJTIwJTNEJTIwZ2V0YXR0cihjb25maWclMkMlMjAlMjJoZWFkX2RpbSUyMiUyQyUyMGNvbmZpZy5oaWRkZW5fc2l6ZSUyMCUyRiUyRiUyMGNvbmZpZy5udW1fYXR0ZW50aW9uX2hlYWRzKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYubnVtX2tleV92YWx1ZV9ncm91cHMlMjAlM0QlMjBjb25maWcubnVtX2F0dGVudGlvbl9oZWFkcyUyMCUyRiUyRiUyMGNvbmZpZy5udW1fa2V5X3ZhbHVlX2hlYWRzJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc2VsZi5zY2FsaW5nJTIwJTNEJTIwc2VsZi5oZWFkX2RpbSoqLTAuNSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYuYXR0ZW50aW9uX2Ryb3BvdXQlMjAlM0QlMjBjb25maWcuYXR0ZW50aW9uX2Ryb3BvdXQlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBzZWxmLmlzX2NhdXNhbCUyMCUzRCUyMFRydWUlMEElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBzZWxmLnFrdl9wcm9qJTIwJTNEJTIwbm4uTGluZWFyKGNvbmZpZy5oaWRkZW5fc2l6ZSUyQyUyMDMlMjAqJTIwY29uZmlnLm51bV9hdHRlbnRpb25faGVhZHMlMjAqJTIwc2VsZi5oZWFkX2RpbSUyQyUyMGJpYXMlM0RUcnVlKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNlbGYub19wcm9qJTIwJTNEJTIwbm4uTGluZWFyKGNvbmZpZy5udW1fYXR0ZW50aW9uX2hlYWRzJTIwKiUyMHNlbGYuaGVhZF9kaW0lMkMlMjBjb25maWcuaGlkZGVuX3NpemUlMkMlMjBiaWFzJTNERmFsc2UpJTBBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwaWYlMjBzZWxmLmNvbmZpZy5sYXllcl90eXBlcyU1QmxheWVyX2lkeCU1RCUyMCUzRCUzRCUyMCUyMnNsaWRpbmdfYXR0ZW50aW9uJTIyJTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc2VsZi5zbGlkaW5nX3dpbmRvdyUyMCUzRCUyMGNvbmZpZy5zbGlkaW5nX3dpbmRvdyUwQSUwQSUyMCUyMCUyMCUyMGRlZiUyMGZvcndhcmQoJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc2VsZiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGhpZGRlbl9zdGF0ZXMlM0ElMjB0b3JjaC5UZW5zb3IlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBwb3NpdGlvbl9lbWJlZGRpbmdzJTNBJTIwdHVwbGUlNUJ0b3JjaC5UZW5zb3IlMkMlMjB0b3JjaC5UZW5zb3IlNUQlMjAlN0MlMjBOb25lJTIwJTNEJTIwTm9uZSUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGF0dGVudGlvbl9tYXNrJTNBJTIwdG9yY2guVGVuc29yJTIwJTdDJTIwTm9uZSUyMCUzRCUyME5vbmUlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBjYWNoZSUzQSUyMENhY2hlJTIwJTdDJTIwTm9uZSUyMCUzRCUyME5vbmUlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAqKmt3YXJncyUzQSUyMFVucGFjayU1QlRyYW5zZm9ybWVyc0t3YXJncyU1RCUyQyUwQSUyMCUyMCUyMCUyMCklMjAtJTNFJTIwdHVwbGUlNUJ0b3JjaC5UZW5zb3IlMkMlMjB0b3JjaC5UZW5zb3IlNUQlM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBpbnB1dF9zaGFwZSUyMCUzRCUyMGhpZGRlbl9zdGF0ZXMuc2hhcGUlNUIlM0EtMSU1RCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGhpZGRlbl9zaGFwZSUyMCUzRCUyMCgqaW5wdXRfc2hhcGUlMkMlMjAtMSUyQyUyMHNlbGYuaGVhZF9kaW0pJTBBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwcXVlcnlfc3RhdGVzJTJDJTIwa2V5X3N0YXRlcyUyQyUyMHZhbHVlX3N0YXRlcyUyMCUzRCUyMHNlbGYucWt2X3Byb2ooaGlkZGVuX3N0YXRlcykuY2h1bmsoMyUyQyUyMGRpbSUzRC0xKSUwQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHF1ZXJ5X3N0YXRlcyUyMCUzRCUyMHF1ZXJ5X3N0YXRlcy52aWV3KGhpZGRlbl9zaGFwZSkudHJhbnNwb3NlKDElMkMlMjAyKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGtleV9zdGF0ZXMlMjAlM0QlMjBrZXlfc3RhdGVzLnZpZXcoaGlkZGVuX3NoYXBlKS50cmFuc3Bvc2UoMSUyQyUyMDIpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwdmFsdWVfc3RhdGVzJTIwJTNEJTIwdmFsdWVfc3RhdGVzLnZpZXcoaGlkZGVuX3NoYXBlKS50cmFuc3Bvc2UoMSUyQyUyMDIpJTBBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwY29zJTJDJTIwc2luJTIwJTNEJTIwcG9zaXRpb25fZW1iZWRkaW5ncyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHF1ZXJ5X3N0YXRlcyUyQyUyMGtleV9zdGF0ZXMlMjAlM0QlMjBhcHBseV9yb3RhcnlfcG9zX2VtYihxdWVyeV9zdGF0ZXMlMkMlMjBrZXlfc3RhdGVzJTJDJTIwY29zJTJDJTIwc2luKSUwQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGlmJTIwY2FjaGUlMjBpcyUyMG5vdCUyME5vbmUlM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBrZXlfc3RhdGVzJTJDJTIwdmFsdWVfc3RhdGVzJTIwJTNEJTIwY2FjaGUudXBkYXRlKGtleV9zdGF0ZXMlMkMlMjB2YWx1ZV9zdGF0ZXMlMkMlMjBzZWxmLmxheWVyX2lkeCklMEElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBhdHRuX291dHB1dCUyQyUyMGF0dG5fd2VpZ2h0cyUyMCUzRCUyMHNkcGFfYXR0ZW50aW9uX2ZvcndhcmQoJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwc2VsZiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHF1ZXJ5X3N0YXRlcyUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGtleV9zdGF0ZXMlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjB2YWx1ZV9zdGF0ZXMlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBhdHRlbnRpb25fbWFzayUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGRyb3BvdXQlM0QwLjAlMjBpZiUyMG5vdCUyMHNlbGYudHJhaW5pbmclMjBlbHNlJTIwc2VsZi5hdHRlbnRpb25fZHJvcG91dCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNjYWxpbmclM0RzZWxmLnNjYWxpbmclMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAqKmt3YXJncyUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCklMEElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBhdHRuX291dHB1dCUyMCUzRCUyMGF0dG5fb3V0cHV0LnJlc2hhcGUoKmlucHV0X3NoYXBlJTJDJTIwLTEpLmNvbnRpZ3VvdXMoKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGF0dG5fb3V0cHV0JTIwJTNEJTIwc2VsZi5vX3Byb2ooYXR0bl9vdXRwdXQpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwcmV0dXJuJTIwYXR0bl9vdXRwdXQlMkMlMjBhdHRuX3dlaWdodHMlMEElMEElMEElMjMlMjBSZWdpc3RlcmluZyUyMG1vbmtleSUyMHBhdGNoZXMlMjBmb3IlMjB0aGUlMjBuZXclMjBhdHRlbnRpb24lMjBhbmQlMjBleHBlcnRzJTIwbW9kdWxlcy4lMEFyZWdpc3Rlcl9wYXRjaF9tYXBwaW5nKCUwQSUyMCUyMCUyMCUyMG1hcHBpbmclM0QlN0IlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjJRd2VuMk1vZUV4cGVydHMlMjIlM0ElMjBNb2R1bGVMaXN0RXhwZXJ0cyUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMlF3ZW4yTW9lQXR0ZW50aW9uJTIyJTNBJTIwRnVzZWRRS1ZBdHRlbnRpb24lMkMlMEElMjAlMjAlMjAlMjAlN0QlMEEpJTBBJTBBJTIzJTIwUmVnaXN0ZXJpbmclMjB3ZWlnaHQlMjBjb252ZXJzaW9uJTIwbWFwcGluZ3MlMjBhZGFwdGVkJTIwZm9yJTIwdGhlJTIwbmV3JTIwbW9kdWxlcy4lMjBUaGlzJTIwcmVnaXN0cmF0aW9uJTIwd2lsbCUzQSUwQSUyMyUyMC0lMjBPdmVycmlkZSUyMHRoZSUyMG9yaWdpbmFsJTIwY29udmVyc2lvbiUyMG1hcHBpbmclMjBmb3IlMjBxd2VuMl9tb2UlMjB3aGljaCUyMGNvbmNhdGVuYXRlZCUyMHRoZSUyMGV4cGVydHMlMjBpbnRvJTIwYSUyMHNpbmdsZSUyMHBhcmFtZXRlciUyMGZvcm1hdC4lMEElMjMlMjAtJTIwQ29uY2F0ZW5hdGUlMjB0aGUlMjBxX3Byb2olMkMlMjBrX3Byb2olMkMlMjB2X3Byb2olMjB3ZWlnaHRzJTJGYmlhc2VzJTIwaW50byUyMGElMjBzaW5nbGUlMjBxa3ZfcHJvaiUyMHdlaWdodCUyRmJpYXMlMjBmb3IlMjB0aGUlMjBuZXclMjBmdXNlZCUyMGF0dGVudGlvbiUyMG1vZHVsZS4lMEFyZWdpc3Rlcl9jaGVja3BvaW50X2NvbnZlcnNpb25fbWFwcGluZyglMEElMjAlMjAlMjAlMjBtb2RlbF90eXBlX29yX2NsYXNzX25hbWUlM0QlMjJxd2VuMl9tb2UlMjIlMkMlMEElMjAlMjAlMjAlMjBtYXBwaW5nJTNEJTVCJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwV2VpZ2h0Q29udmVydGVyKCUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHNvdXJjZV9wYXR0ZXJucyUzRCU1QiUyMnFfcHJvaiUyMiUyQyUyMCUyMmtfcHJvaiUyMiUyQyUyMCUyMnZfcHJvaiUyMiU1RCUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHRhcmdldF9wYXR0ZXJucyUzRCU1QiUyMnFrdl9wcm9qJTIyJTVEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwb3BlcmF0aW9ucyUzRCU1QkNvbmNhdGVuYXRlKGRpbSUzRDApJTVEJTJDJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwKSUyQyUwQSUyMCUyMCUyMCUyMCU1RCUyQyUwQSUyMCUyMCUyMCUyMG92ZXJ3cml0ZSUzRFRydWUlMkMlMEEpJTBBJTBBbW9kZWwlMjAlM0QlMjBBdXRvTW9kZWxGb3JDYXVzYWxMTS5mcm9tX3ByZXRyYWluZWQoJTIyUXdlbiUyRlF3ZW4xLjUtTW9FLUEyLjdCJTIyKQ==",highlighted:`<span class="hljs-keyword">from</span> typing <span class="hljs-keyword">import</span> Unpack

<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">import</span> torch.nn <span class="hljs-keyword">as</span> nn

<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoModelForCausalLM, Concatenate, WeightConverter
<span class="hljs-keyword">from</span> transformers.activations <span class="hljs-keyword">import</span> ACT2FN
<span class="hljs-keyword">from</span> transformers.cache_utils <span class="hljs-keyword">import</span> Cache
<span class="hljs-keyword">from</span> transformers.conversion_mapping <span class="hljs-keyword">import</span> register_checkpoint_conversion_mapping
<span class="hljs-keyword">from</span> transformers.integrations.sdpa_attention <span class="hljs-keyword">import</span> sdpa_attention_forward
<span class="hljs-keyword">from</span> transformers.models.qwen2_moe.modeling_qwen2_moe <span class="hljs-keyword">import</span> apply_rotary_pos_emb
<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping
<span class="hljs-keyword">from</span> transformers.utils.generic <span class="hljs-keyword">import</span> TransformersKwargs


<span class="hljs-keyword">class</span> <span class="hljs-title class_">MoeMLP</span>(nn.Module):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, config</span>):
        <span class="hljs-built_in">super</span>().__init__()
        <span class="hljs-variable language_">self</span>.config = config
        <span class="hljs-variable language_">self</span>.num_experts = config.num_experts
        <span class="hljs-variable language_">self</span>.hidden_size = config.hidden_size
        <span class="hljs-variable language_">self</span>.intermediate_size = config.moe_intermediate_size
        <span class="hljs-variable language_">self</span>.gate_proj = nn.Linear(<span class="hljs-variable language_">self</span>.hidden_size, <span class="hljs-variable language_">self</span>.intermediate_size, bias=<span class="hljs-literal">False</span>)
        <span class="hljs-variable language_">self</span>.up_proj = nn.Linear(<span class="hljs-variable language_">self</span>.hidden_size, <span class="hljs-variable language_">self</span>.intermediate_size, bias=<span class="hljs-literal">False</span>)
        <span class="hljs-variable language_">self</span>.down_proj = nn.Linear(<span class="hljs-variable language_">self</span>.intermediate_size, <span class="hljs-variable language_">self</span>.hidden_size, bias=<span class="hljs-literal">False</span>)
        <span class="hljs-variable language_">self</span>.act_fn = ACT2FN[config.hidden_act]

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">forward</span>(<span class="hljs-params">self, x</span>):
        down_proj = <span class="hljs-variable language_">self</span>.down_proj(<span class="hljs-variable language_">self</span>.act_fn(<span class="hljs-variable language_">self</span>.gate_proj(x)) * <span class="hljs-variable language_">self</span>.up_proj(x))
        <span class="hljs-keyword">return</span> down_proj


<span class="hljs-comment"># Adapted from the original Qwen2MoeExperts</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">ModuleListExperts</span>(nn.ModuleList):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, config</span>):
        <span class="hljs-built_in">super</span>().__init__()
        <span class="hljs-variable language_">self</span>.config = config
        <span class="hljs-variable language_">self</span>.num_experts = config.num_experts
        <span class="hljs-keyword">for</span> _ <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-variable language_">self</span>.num_experts):
            <span class="hljs-variable language_">self</span>.append(MoeMLP(config))

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">forward</span>(<span class="hljs-params">
        self, hidden_states: torch.Tensor, top_k_index: torch.Tensor, top_k_weights: torch.Tensor
    </span>) -&gt; torch.Tensor:
        final_hidden_states = torch.zeros_like(hidden_states)
        <span class="hljs-keyword">with</span> torch.no_grad():
            expert_mask = torch.nn.functional.one_hot(top_k_index, num_classes=<span class="hljs-variable language_">self</span>.num_experts)
            expert_mask = expert_mask.permute(<span class="hljs-number">2</span>, <span class="hljs-number">1</span>, <span class="hljs-number">0</span>)

        <span class="hljs-keyword">for</span> expert_idx <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-variable language_">self</span>.num_experts):
            top_k_pos, token_idx = torch.where(expert_mask[expert_idx])
            current_state = hidden_states[token_idx]
            current_hidden_states = <span class="hljs-variable language_">self</span>[expert_idx](current_state)
            current_hidden_states = current_hidden_states * top_k_weights[token_idx, top_k_pos, <span class="hljs-literal">None</span>]
            final_hidden_states.index_add_(<span class="hljs-number">0</span>, token_idx, current_hidden_states.to(final_hidden_states.dtype))
        <span class="hljs-keyword">return</span> final_hidden_states


<span class="hljs-comment"># Adapted from the original Qwen2MoeAttention</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">FusedQKVAttention</span>(nn.Module):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, config, layer_idx: <span class="hljs-built_in">int</span></span>):
        <span class="hljs-built_in">super</span>().__init__()
        <span class="hljs-variable language_">self</span>.config = config
        <span class="hljs-variable language_">self</span>.layer_idx = layer_idx
        <span class="hljs-variable language_">self</span>.head_dim = <span class="hljs-built_in">getattr</span>(config, <span class="hljs-string">&quot;head_dim&quot;</span>, config.hidden_size // config.num_attention_heads)
        <span class="hljs-variable language_">self</span>.num_key_value_groups = config.num_attention_heads // config.num_key_value_heads
        <span class="hljs-variable language_">self</span>.scaling = <span class="hljs-variable language_">self</span>.head_dim**-<span class="hljs-number">0.5</span>
        <span class="hljs-variable language_">self</span>.attention_dropout = config.attention_dropout
        <span class="hljs-variable language_">self</span>.is_causal = <span class="hljs-literal">True</span>

        <span class="hljs-variable language_">self</span>.qkv_proj = nn.Linear(config.hidden_size, <span class="hljs-number">3</span> * config.num_attention_heads * <span class="hljs-variable language_">self</span>.head_dim, bias=<span class="hljs-literal">True</span>)
        <span class="hljs-variable language_">self</span>.o_proj = nn.Linear(config.num_attention_heads * <span class="hljs-variable language_">self</span>.head_dim, config.hidden_size, bias=<span class="hljs-literal">False</span>)

        <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.config.layer_types[layer_idx] == <span class="hljs-string">&quot;sliding_attention&quot;</span>:
            <span class="hljs-variable language_">self</span>.sliding_window = config.sliding_window

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">forward</span>(<span class="hljs-params">
        self,
        hidden_states: torch.Tensor,
        position_embeddings: <span class="hljs-built_in">tuple</span>[torch.Tensor, torch.Tensor] | <span class="hljs-literal">None</span> = <span class="hljs-literal">None</span>,
        attention_mask: torch.Tensor | <span class="hljs-literal">None</span> = <span class="hljs-literal">None</span>,
        cache: Cache | <span class="hljs-literal">None</span> = <span class="hljs-literal">None</span>,
        **kwargs: Unpack[TransformersKwargs],
    </span>) -&gt; <span class="hljs-built_in">tuple</span>[torch.Tensor, torch.Tensor]:
        input_shape = hidden_states.shape[:-<span class="hljs-number">1</span>]
        hidden_shape = (*input_shape, -<span class="hljs-number">1</span>, <span class="hljs-variable language_">self</span>.head_dim)

        query_states, key_states, value_states = <span class="hljs-variable language_">self</span>.qkv_proj(hidden_states).chunk(<span class="hljs-number">3</span>, dim=-<span class="hljs-number">1</span>)

        query_states = query_states.view(hidden_shape).transpose(<span class="hljs-number">1</span>, <span class="hljs-number">2</span>)
        key_states = key_states.view(hidden_shape).transpose(<span class="hljs-number">1</span>, <span class="hljs-number">2</span>)
        value_states = value_states.view(hidden_shape).transpose(<span class="hljs-number">1</span>, <span class="hljs-number">2</span>)

        cos, sin = position_embeddings
        query_states, key_states = apply_rotary_pos_emb(query_states, key_states, cos, sin)

        <span class="hljs-keyword">if</span> cache <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">None</span>:
            key_states, value_states = cache.update(key_states, value_states, <span class="hljs-variable language_">self</span>.layer_idx)

        attn_output, attn_weights = sdpa_attention_forward(
            <span class="hljs-variable language_">self</span>,
            query_states,
            key_states,
            value_states,
            attention_mask,
            dropout=<span class="hljs-number">0.0</span> <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> <span class="hljs-variable language_">self</span>.training <span class="hljs-keyword">else</span> <span class="hljs-variable language_">self</span>.attention_dropout,
            scaling=<span class="hljs-variable language_">self</span>.scaling,
            **kwargs,
        )

        attn_output = attn_output.reshape(*input_shape, -<span class="hljs-number">1</span>).contiguous()
        attn_output = <span class="hljs-variable language_">self</span>.o_proj(attn_output)
        <span class="hljs-keyword">return</span> attn_output, attn_weights


<span class="hljs-comment"># Registering monkey patches for the new attention and experts modules.</span>
register_patch_mapping(
    mapping={
        <span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>: ModuleListExperts,
        <span class="hljs-string">&quot;Qwen2MoeAttention&quot;</span>: FusedQKVAttention,
    }
)

<span class="hljs-comment"># Registering weight conversion mappings adapted for the new modules. This registration will:</span>
<span class="hljs-comment"># - Override the original conversion mapping for qwen2_moe which concatenated the experts into a single parameter format.</span>
<span class="hljs-comment"># - Concatenate the q_proj, k_proj, v_proj weights/biases into a single qkv_proj weight/bias for the new fused attention module.</span>
register_checkpoint_conversion_mapping(
    model_type_or_class_name=<span class="hljs-string">&quot;qwen2_moe&quot;</span>,
    mapping=[
        WeightConverter(
            source_patterns=[<span class="hljs-string">&quot;q_proj&quot;</span>, <span class="hljs-string">&quot;k_proj&quot;</span>, <span class="hljs-string">&quot;v_proj&quot;</span>],
            target_patterns=[<span class="hljs-string">&quot;qkv_proj&quot;</span>],
            operations=[Concatenate(dim=<span class="hljs-number">0</span>)],
        ),
    ],
    overwrite=<span class="hljs-literal">True</span>,
)

model = AutoModelForCausalLM.from_pretrained(<span class="hljs-string">&quot;Qwen/Qwen1.5-MoE-A2.7B&quot;</span>)`,lang:"python",wrap:!1});var D=l(K,2);a(D,{title:"Recording and replaying MoE expert routing",local:"recording-and-replaying-moe-expert-routing",headingTag:"h2"});var P=l(D,8);s(P,{code:"ZnJvbSUyMGNvbnRleHRsaWIlMjBpbXBvcnQlMjBjb250ZXh0bWFuYWdlciUwQSUwQWltcG9ydCUyMHRvcmNoJTBBaW1wb3J0JTIwdG9yY2gubm4uZnVuY3Rpb25hbCUyMGFzJTIwRiUwQSUwQWZyb20lMjB0cmFuc2Zvcm1lcnMlMjBpbXBvcnQlMjBRd2VuM01vZUNvbmZpZyUyQyUyMFF3ZW4zTW9lRm9yQ2F1c2FsTE0lMEFmcm9tJTIwdHJhbnNmb3JtZXJzLm1vZGVscy5xd2VuM19tb2UubW9kZWxpbmdfcXdlbjNfbW9lJTIwaW1wb3J0JTIwUXdlbjNNb2VUb3BLUm91dGVyJTBBZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjBhcHBseV9wYXRjaGVzJTJDJTIwcmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyUwQWZyb20lMjB0cmFuc2Zvcm1lcnMudXRpbHMub3V0cHV0X2NhcHR1cmluZyUyMGltcG9ydCUyMF9DQU5fUkVDT1JEX1JFR0lTVFJZJTJDJTIwT3V0cHV0UmVjb3JkZXIlMEElMEElMEFjbGFzcyUyMFJlcGxheWFibGVRd2VuM01vZVRvcEtSb3V0ZXIoUXdlbjNNb2VUb3BLUm91dGVyKSUzQSUwQSUyMCUyMCUyMCUyMF9mb3JjZWRfaW5kaWNlcyUzQSUyMHRvcmNoLlRlbnNvciUyMCU3QyUyME5vbmUlMjAlM0QlMjBOb25lJTBBJTBBJTIwJTIwJTIwJTIwZGVmJTIwZm9yd2FyZChzZWxmJTJDJTIwaGlkZGVuX3N0YXRlcyklM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBoaWRkZW5fc3RhdGVzJTIwJTNEJTIwaGlkZGVuX3N0YXRlcy5yZXNoYXBlKC0xJTJDJTIwc2VsZi5oaWRkZW5fZGltKSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHJvdXRlcl9sb2dpdHMlMjAlM0QlMjBGLmxpbmVhcihoaWRkZW5fc3RhdGVzJTJDJTIwc2VsZi53ZWlnaHQpJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwcm91dGVyX2xvZ2l0cyUyMCUzRCUyMEYuc29mdG1heChyb3V0ZXJfbG9naXRzJTJDJTIwZHR5cGUlM0R0b3JjaC5mbG9hdCUyQyUyMGRpbSUzRC0xKSUwQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGlmJTIwc2VsZi5fZm9yY2VkX2luZGljZXMlMjBpcyUyMG5vdCUyME5vbmUlM0ElMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjByb3V0ZXJfaW5kaWNlcyUyMCUzRCUyMHNlbGYuX2ZvcmNlZF9pbmRpY2VzLnRvKHJvdXRlcl9sb2dpdHMuZGV2aWNlKS5sb25nKCklMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjMlMjBNZWdhdHJvbi1zdHlsZSUyMHJlcGxheSUzQSUyMHByZXNlcnZlJTIwZXhwZXJ0JTIwcGF0aCUyQyUyMHJlY29tcHV0ZSUyMGN1cnJlbnQlMjBzY29yZXMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjByb3V0ZXJfdG9wX3ZhbHVlJTIwJTNEJTIwcm91dGVyX2xvZ2l0cy5nYXRoZXIoLTElMkMlMjByb3V0ZXJfaW5kaWNlcyklMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBlbHNlJTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwcm91dGVyX3RvcF92YWx1ZSUyQyUyMHJvdXRlcl9pbmRpY2VzJTIwJTNEJTIwdG9yY2gudG9wayhyb3V0ZXJfbG9naXRzJTJDJTIwc2VsZi50b3BfayUyQyUyMGRpbSUzRC0xKSUwQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMGlmJTIwc2VsZi5ub3JtX3RvcGtfcHJvYiUzQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHJvdXRlcl90b3BfdmFsdWUlMjAlM0QlMjByb3V0ZXJfdG9wX3ZhbHVlJTIwJTJGJTIwcm91dGVyX3RvcF92YWx1ZS5zdW0oZGltJTNELTElMkMlMjBrZWVwZGltJTNEVHJ1ZSklMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjByZXR1cm4lMjByb3V0ZXJfbG9naXRzJTJDJTIwcm91dGVyX3RvcF92YWx1ZS50byhyb3V0ZXJfbG9naXRzLmR0eXBlKSUyQyUyMHJvdXRlcl9pbmRpY2VzJTBBJTBBJTBBJTQwY29udGV4dG1hbmFnZXIlMEFkZWYlMjByZXBsYXlfbW9lX3JvdXRpbmcobW9kZWwlMkMlMjBzZWxlY3RlZF9leHBlcnRzX3Blcl9sYXllciklM0ElMEElMjAlMjAlMjAlMjByb3V0ZXJzJTIwJTNEJTIwJTVCbSUyMGZvciUyMG0lMjBpbiUyMG1vZGVsLm1vZHVsZXMoKSUyMGlmJTIwaXNpbnN0YW5jZShtJTJDJTIwUmVwbGF5YWJsZVF3ZW4zTW9lVG9wS1JvdXRlciklNUQlMEElMjAlMjAlMjAlMjBpZiUyMGxlbihyb3V0ZXJzKSUyMCElM0QlMjBsZW4oc2VsZWN0ZWRfZXhwZXJ0c19wZXJfbGF5ZXIpJTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwcmFpc2UlMjBWYWx1ZUVycm9yKGYlMjJHb3QlMjAlN0JsZW4ocm91dGVycyklN0QlMjByb3V0ZXJzJTIwYnV0JTIwJTdCbGVuKHNlbGVjdGVkX2V4cGVydHNfcGVyX2xheWVyKSU3RCUyMHRlbnNvcnMlMjIpJTBBJTIwJTIwJTIwJTIwZm9yJTIwciUyQyUyMHQlMjBpbiUyMHppcChyb3V0ZXJzJTJDJTIwc2VsZWN0ZWRfZXhwZXJ0c19wZXJfbGF5ZXIpJTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwci5fZm9yY2VkX2luZGljZXMlMjAlM0QlMjB0JTBBJTIwJTIwJTIwJTIwdHJ5JTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIweWllbGQlMEElMjAlMjAlMjAlMjBmaW5hbGx5JTNBJTBBJTIwJTIwJTIwJTIwJTIwJTIwJTIwJTIwZm9yJTIwciUyMGluJTIwcm91dGVycyUzQSUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHIuX2ZvcmNlZF9pbmRpY2VzJTIwJTNEJTIwTm9uZSUwQSUwQSUwQSUyMyUyMFN3YXAlMjB0aGUlMjByb3V0ZXIlMjBjbGFzcyUyMGFuZCUyMGNvbnN0cnVjdCUyMHRoZSUyMG1vZGVsJTBBcmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyglN0IlMjJRd2VuM01vZVRvcEtSb3V0ZXIlMjIlM0ElMjBSZXBsYXlhYmxlUXdlbjNNb2VUb3BLUm91dGVyJTdEKSUwQXdpdGglMjBhcHBseV9wYXRjaGVzKCklM0ElMEElMjAlMjAlMjAlMjBtb2RlbCUyMCUzRCUyMFF3ZW4zTW9lRm9yQ2F1c2FsTE0oUXdlbjNNb2VDb25maWcoLi4uKSkuZXZhbCgpJTBBJTBBJTIzJTIwRXhwb3NlJTIwJTYwb3V0cHV0X3NlbGVjdGVkX2V4cGVydHMlM0RUcnVlJTYwJTIwb24lMjB0aGUlMjBiYXNlJTIwbW9kZWwlMjBieSUyMGFkZGluZyUyMGFuJTIwT3V0cHV0UmVjb3JkZXIlMEElMjMlMjBhdCUyMHJ1bnRpbWUuJTIwSW5kZXglMjAyJTIwb2YlMjB0aGUlMjByb3V0ZXIncyUyMHR1cGxlJTIwb3V0cHV0JTIwaXMlMjB0aGUlMjBleHBlcnQlMjBpbmRpY2VzLiUwQWlubmVyJTIwJTNEJTIwbW9kZWwubW9kZWwlMEFleGlzdGluZyUyMCUzRCUyMF9DQU5fUkVDT1JEX1JFR0lTVFJZLmdldChpbm5lciklMEFfQ0FOX1JFQ09SRF9SRUdJU1RSWSU1QmlubmVyJTVEJTIwJTNEJTIwJTdCJTBBJTIwJTIwJTIwJTIwKipleGlzdGluZyUyQyUwQSUyMCUyMCUyMCUyMCUyMnNlbGVjdGVkX2V4cGVydHMlMjIlM0ElMjBPdXRwdXRSZWNvcmRlcihSZXBsYXlhYmxlUXdlbjNNb2VUb3BLUm91dGVyJTJDJTIwaW5kZXglM0QyKSUyQyUwQSU3RCUwQSUwQSUyMyUyMFJlY29yZCUwQWNhcHR1cmVkJTIwJTNEJTIwaW5uZXIoaW5wdXRfaWRzJTNEaW5wdXRfaWRzJTJDJTIwb3V0cHV0X3NlbGVjdGVkX2V4cGVydHMlM0RUcnVlKSUwQXNlbGVjdGVkX2V4cGVydHMlMjAlM0QlMjBjYXB0dXJlZC5zZWxlY3RlZF9leHBlcnRzJTIwJTIwJTIzJTIwdHVwbGUlMjBvZiUyMChudW1fdG9rZW5zJTJDJTIwdG9wX2spJTIwTG9uZ1RlbnNvcnMlMEElMEElMjMlMjBSZXBsYXklMjAlRTIlODAlOTQlMjBzYW1lJTIwZXhwZXJ0JTIwcGF0aCUyMHJlZ2FyZGxlc3MlMjBvZiUyMGN1cnJlbnQlMjByb3V0ZXIlMjB3ZWlnaHRzJTBBd2l0aCUyMHJlcGxheV9tb2Vfcm91dGluZyhpbm5lciUyQyUyMGxpc3Qoc2VsZWN0ZWRfZXhwZXJ0cykpJTNBJTBBJTIwJTIwJTIwJTIwb3V0cHV0cyUyMCUzRCUyMGlubmVyKGlucHV0X2lkcyUzRGlucHV0X2lkcyk=",highlighted:`<span class="hljs-keyword">from</span> contextlib <span class="hljs-keyword">import</span> contextmanager

<span class="hljs-keyword">import</span> torch
<span class="hljs-keyword">import</span> torch.nn.functional <span class="hljs-keyword">as</span> F

<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> Qwen3MoeConfig, Qwen3MoeForCausalLM
<span class="hljs-keyword">from</span> transformers.models.qwen3_moe.modeling_qwen3_moe <span class="hljs-keyword">import</span> Qwen3MoeTopKRouter
<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> apply_patches, register_patch_mapping
<span class="hljs-keyword">from</span> transformers.utils.output_capturing <span class="hljs-keyword">import</span> _CAN_RECORD_REGISTRY, OutputRecorder


<span class="hljs-keyword">class</span> <span class="hljs-title class_">ReplayableQwen3MoeTopKRouter</span>(<span class="hljs-title class_ inherited__">Qwen3MoeTopKRouter</span>):
    _forced_indices: torch.Tensor | <span class="hljs-literal">None</span> = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">forward</span>(<span class="hljs-params">self, hidden_states</span>):
        hidden_states = hidden_states.reshape(-<span class="hljs-number">1</span>, <span class="hljs-variable language_">self</span>.hidden_dim)
        router_logits = F.linear(hidden_states, <span class="hljs-variable language_">self</span>.weight)
        router_logits = F.softmax(router_logits, dtype=torch.<span class="hljs-built_in">float</span>, dim=-<span class="hljs-number">1</span>)

        <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>._forced_indices <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">None</span>:
            router_indices = <span class="hljs-variable language_">self</span>._forced_indices.to(router_logits.device).long()
            <span class="hljs-comment"># Megatron-style replay: preserve expert path, recompute current scores</span>
            router_top_value = router_logits.gather(-<span class="hljs-number">1</span>, router_indices)
        <span class="hljs-keyword">else</span>:
            router_top_value, router_indices = torch.topk(router_logits, <span class="hljs-variable language_">self</span>.top_k, dim=-<span class="hljs-number">1</span>)

        <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.norm_topk_prob:
            router_top_value = router_top_value / router_top_value.<span class="hljs-built_in">sum</span>(dim=-<span class="hljs-number">1</span>, keepdim=<span class="hljs-literal">True</span>)
        <span class="hljs-keyword">return</span> router_logits, router_top_value.to(router_logits.dtype), router_indices


<span class="hljs-meta">@contextmanager</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">replay_moe_routing</span>(<span class="hljs-params">model, selected_experts_per_layer</span>):
    routers = [m <span class="hljs-keyword">for</span> m <span class="hljs-keyword">in</span> model.modules() <span class="hljs-keyword">if</span> <span class="hljs-built_in">isinstance</span>(m, ReplayableQwen3MoeTopKRouter)]
    <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(routers) != <span class="hljs-built_in">len</span>(selected_experts_per_layer):
        <span class="hljs-keyword">raise</span> ValueError(<span class="hljs-string">f&quot;Got <span class="hljs-subst">{<span class="hljs-built_in">len</span>(routers)}</span> routers but <span class="hljs-subst">{<span class="hljs-built_in">len</span>(selected_experts_per_layer)}</span> tensors&quot;</span>)
    <span class="hljs-keyword">for</span> r, t <span class="hljs-keyword">in</span> <span class="hljs-built_in">zip</span>(routers, selected_experts_per_layer):
        r._forced_indices = t
    <span class="hljs-keyword">try</span>:
        <span class="hljs-keyword">yield</span>
    <span class="hljs-keyword">finally</span>:
        <span class="hljs-keyword">for</span> r <span class="hljs-keyword">in</span> routers:
            r._forced_indices = <span class="hljs-literal">None</span>


<span class="hljs-comment"># Swap the router class and construct the model</span>
register_patch_mapping({<span class="hljs-string">&quot;Qwen3MoeTopKRouter&quot;</span>: ReplayableQwen3MoeTopKRouter})
<span class="hljs-keyword">with</span> apply_patches():
    model = Qwen3MoeForCausalLM(Qwen3MoeConfig(...)).<span class="hljs-built_in">eval</span>()

<span class="hljs-comment"># Expose \`output_selected_experts=True\` on the base model by adding an OutputRecorder</span>
<span class="hljs-comment"># at runtime. Index 2 of the router&#x27;s tuple output is the expert indices.</span>
inner = model.model
existing = _CAN_RECORD_REGISTRY.get(inner)
_CAN_RECORD_REGISTRY[inner] = {
    **existing,
    <span class="hljs-string">&quot;selected_experts&quot;</span>: OutputRecorder(ReplayableQwen3MoeTopKRouter, index=<span class="hljs-number">2</span>),
}

<span class="hljs-comment"># Record</span>
captured = inner(input_ids=input_ids, output_selected_experts=<span class="hljs-literal">True</span>)
selected_experts = captured.selected_experts  <span class="hljs-comment"># tuple of (num_tokens, top_k) LongTensors</span>

<span class="hljs-comment"># Replay — same expert path regardless of current router weights</span>
<span class="hljs-keyword">with</span> replay_moe_routing(inner, <span class="hljs-built_in">list</span>(selected_experts)):
    outputs = inner(input_ids=input_ids)`,lang:"python",wrap:!1});var O=l(P,4);a(O,{title:"Interop with vLLM",local:"interop-with-vllm",headingTag:"h3"});var $=l(O,4);s($,{code:"c2VsZWN0ZWQlMjAlM0QlMjAlNUIlMEElMjAlMjAlMjAlMjB0b3JjaC5mcm9tX251bXB5KHJvdXRlZF9leHBlcnRzJTVCJTNBJTJDJTIwbGF5ZXIlMkMlMjAlM0ElNUQuY29weSgpKS5sb25nKCklMEElMjAlMjAlMjAlMjBmb3IlMjBsYXllciUyMGluJTIwcmFuZ2Uocm91dGVkX2V4cGVydHMuc2hhcGUlNUIxJTVEKSUwQSU1RCUwQXdpdGglMjByZXBsYXlfbW9lX3JvdXRpbmcobW9kZWwlMkMlMjBzZWxlY3RlZCklM0ElMEElMjAlMjAlMjAlMjBsb3NzJTIwJTNEJTIwbW9kZWwoaW5wdXRfaWRzJTNEaW5wdXRfaWRzJTJDJTIwbGFiZWxzJTNEbGFiZWxzKS5sb3Nz",highlighted:`selected = [
    torch.from_numpy(routed_experts[:, layer, :].copy()).long()
    <span class="hljs-keyword">for</span> layer <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(routed_experts.shape[<span class="hljs-number">1</span>])
]
<span class="hljs-keyword">with</span> replay_moe_routing(model, selected):
    loss = model(input_ids=input_ids, labels=labels).loss`,lang:"python",wrap:!1});var ll=l($,4);a(ll,{title:"API reference",local:"transformers.monkey_patching.register_patch_mapping",headingTag:"h2"});var h=l(ll,2),sl=r(h);c(sl,{name:"transformers.monkey_patching.register_patch_mapping",anchor:"transformers.monkey_patching.register_patch_mapping",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/monkey_patching.py#L85",parameters:[{name:"mapping",val:": dict[str, type[torch.nn.Module]]"},{name:"overwrite",val:": bool = False"}],parametersDescription:[{anchor:"transformers.monkey_patching.register_patch_mapping.mapping",description:`<strong>mapping</strong> (<code>Dict[str, type[nn.Module]]</code>) &#x2014;
Mapping from original class names (or regex patterns) to replacement classes. Supports:
<ul>
<li>Exact class names: <code>&quot;Qwen2MoeExperts&quot;</code> &#x2192; <code>CustomExperts</code></li>
<li>Regex patterns: <code>&quot;.*Attention&quot;</code> matches <code>LlamaAttention</code>, <code>MistralAttention</code>, etc.,
or <code>&quot;^Llama\\d+Attention$&quot;</code> matches <code>Llama2Attention</code>, <code>Llama3Attention</code>, etc.</li>
</ul>
<p>Exact matches take precedence over patterns. Patterns are matched using <code>re.search()</code>,
so they can match anywhere in the class name unless you use anchors (<code>^</code> for start, <code>$</code> for end).</p>`,name:"mapping"},{anchor:"transformers.monkey_patching.register_patch_mapping.overwrite",description:`<strong>overwrite</strong> (<code>bool</code>, <em>optional</em>, defaults to <code>False</code>) &#x2014;
Whether to overwrite existing mappings for class names that are already registered.`,name:"overwrite"}]});var ol=l(sl,6);i(ol,{anchor:"transformers.monkey_patching.register_patch_mapping.example",children:(n,p)=>{var e=d(),t=l(M(e),2);s(t,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTBBZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjByZWdpc3Rlcl9wYXRjaF9tYXBwaW5nJTBBJTBBJTIzJTIwRGVmaW5lJTIwY3VzdG9tJTIwZXhwZXJ0JTIwaW1wbGVtZW50YXRpb24lMEFjbGFzcyUyMFNlcXVlbnRpYWxFeHBlcnRzKG5uLk1vZHVsZSklM0ElMEElMjAlMjAlMjAlMjAuLi4lMEElMEElMjMlMjBSZWdpc3RlciUyMGV4YWN0JTIwY2xhc3MlMjBuYW1lJTBBcmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyglMEElMjAlMjAlMjAlMjBtYXBwaW5nJTNEJTdCJTIyUXdlbjJNb2VFeHBlcnRzJTIyJTNBJTIwU2VxdWVudGlhbEV4cGVydHMlN0QlMEEpJTBBJTBBJTIzJTIwUmVnaXN0ZXIlMjB3aXRoJTIwcmVnZXglMjBwYXR0ZXJuJTIwdG8lMjBtYXRjaCUyMG11bHRpcGxlJTIwY2xhc3NlcyUwQXJlZ2lzdGVyX3BhdGNoX21hcHBpbmcoJTBBJTIwJTIwJTIwJTIwbWFwcGluZyUzRCU3QiUyMi4qQXR0ZW50aW9uJTIyJTNBJTIwQ3VzdG9tQXR0ZW50aW9uJTdEJTIwJTIwJTIzJTIwTWF0Y2hlcyUyMExsYW1hQXR0ZW50aW9uJTJDJTIwTWlzdHJhbEF0dGVudGlvbiUyQyUyMGV0Yy4lMEEpJTBBJTBBJTIzJTIwTWF0Y2glMjBzcGVjaWZpYyUyMG1vZGVsJTIwdmVyc2lvbnMlMEFyZWdpc3Rlcl9wYXRjaF9tYXBwaW5nKCUwQSUyMCUyMCUyMCUyMG1hcHBpbmclM0QlN0IlMjIlNUVMbGFtYSU1Q2QlMkJBdHRlbnRpb24lMjQlMjIlM0ElMjBDdXN0b21MbGFtYUF0dGVudGlvbiU3RCUyMCUyMCUyMyUyME1hdGNoZXMlMjBMbGFtYTJBdHRlbnRpb24lMkMlMjBMbGFtYTNBdHRlbnRpb24lMEEpJTBBJTBBJTIzJTIwVGhlJTIwcGF0Y2glMjB3aWxsJTIwYmUlMjBhdXRvbWF0aWNhbGx5JTIwYXBwbGllZCUyMGR1cmluZyUyMGxvYWRpbmclMEFtb2RlbCUyMCUzRCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNLmZyb21fcHJldHJhaW5lZCglMjJtZXRhLWxsYW1hJTJGTGxhbWEtMy4yLTFCJTIyKQ==",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoModelForCausalLM
<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping

<span class="hljs-comment"># Define custom expert implementation</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">SequentialExperts</span>(nn.Module):
    ...

<span class="hljs-comment"># Register exact class name</span>
register_patch_mapping(
    mapping={<span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>: SequentialExperts}
)

<span class="hljs-comment"># Register with regex pattern to match multiple classes</span>
register_patch_mapping(
    mapping={<span class="hljs-string">&quot;.*Attention&quot;</span>: CustomAttention}  <span class="hljs-comment"># Matches LlamaAttention, MistralAttention, etc.</span>
)

<span class="hljs-comment"># Match specific model versions</span>
register_patch_mapping(
    mapping={<span class="hljs-string">&quot;^Llama\\d+Attention$&quot;</span>: CustomLlamaAttention}  <span class="hljs-comment"># Matches Llama2Attention, Llama3Attention</span>
)

<span class="hljs-comment"># The patch will be automatically applied during loading</span>
model = AutoModelForCausalLM.from_pretrained(<span class="hljs-string">&quot;meta-llama/Llama-3.2-1B&quot;</span>)`,lang:"python",wrap:!1}),o(n,e)},$$slots:{default:!0}}),J(2),y(h);var m=l(h,2),al=r(m);c(al,{name:"transformers.monkey_patching.unregister_patch_mapping",anchor:"transformers.monkey_patching.unregister_patch_mapping",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/monkey_patching.py#L158",parameters:[{name:"keys",val:": list[str]"}],parametersDescription:[{anchor:"transformers.monkey_patching.unregister_patch_mapping.keys",description:`<strong>keys</strong> (<code>List[str]</code>) &#x2014;
List of mapping keys (class names or regex patterns) to remove from the patch mapping
(e.g., <code>[&quot;Qwen2MoeExperts&quot;]</code> or <code>[&quot;.*Attention&quot;]</code>).`,name:"keys"}]});var cl=l(al,6);i(cl,{anchor:"transformers.monkey_patching.unregister_patch_mapping.example",children:(n,p)=>{var e=d(),t=l(M(e),2);s(t,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMEF1dG9Nb2RlbEZvckNhdXNhbExNJTBBZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjByZWdpc3Rlcl9wYXRjaF9tYXBwaW5nJTJDJTIwdW5yZWdpc3Rlcl9wYXRjaF9tYXBwaW5nJTBBJTBBJTIzJTIwUmVnaXN0ZXIlMjBhJTIwcGF0Y2glMEFyZWdpc3Rlcl9wYXRjaF9tYXBwaW5nKCUwQSUyMCUyMCUyMCUyMG1hcHBpbmclM0QlN0IlMjJRd2VuMk1vZUV4cGVydHMlMjIlM0ElMjBDdXN0b21FeHBlcnRzJTdEJTBBKSUwQSUwQSUyMyUyMFVucmVnaXN0ZXIlMjB0aGUlMjBwYXRjaCUwQXVucmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyglNUIlMjJRd2VuMk1vZUV4cGVydHMlMjIlNUQpJTBBJTBBJTIzJTIwVGhlJTIwcGF0Y2glMjB3aWxsJTIwbm8lMjBsb25nZXIlMjBiZSUyMGFwcGxpZWQlMjBkdXJpbmclMjBsb2FkaW5nJTBBbW9kZWwlMjAlM0QlMjBBdXRvTW9kZWxGb3JDYXVzYWxMTS5mcm9tX3ByZXRyYWluZWQoJTIyUXdlbiUyRlF3ZW4xLjUtTW9FLUEyLjdCJTIyKQ==",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> AutoModelForCausalLM
<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping, unregister_patch_mapping

<span class="hljs-comment"># Register a patch</span>
register_patch_mapping(
    mapping={<span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>: CustomExperts}
)

<span class="hljs-comment"># Unregister the patch</span>
unregister_patch_mapping([<span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>])

<span class="hljs-comment"># The patch will no longer be applied during loading</span>
model = AutoModelForCausalLM.from_pretrained(<span class="hljs-string">&quot;Qwen/Qwen1.5-MoE-A2.7B&quot;</span>)`,lang:"python",wrap:!1}),o(n,e)},$$slots:{default:!0}}),y(m);var w=l(m,2),el=r(w);c(el,{name:"transformers.monkey_patching.clear_patch_mapping",anchor:"transformers.monkey_patching.clear_patch_mapping",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/monkey_patching.py#L209",parameters:[]});var Ml=l(el,6);i(Ml,{anchor:"transformers.monkey_patching.clear_patch_mapping.example",children:(n,p)=>{var e=d(),t=l(M(e),2);s(t,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycy5tb25rZXlfcGF0Y2hpbmclMjBpbXBvcnQlMjByZWdpc3Rlcl9wYXRjaF9tYXBwaW5nJTJDJTIwY2xlYXJfcGF0Y2hfbWFwcGluZyUwQSUwQSUyMyUyMFJlZ2lzdGVyJTIwc29tZSUyMHBhdGNoZXMlMEFyZWdpc3Rlcl9wYXRjaF9tYXBwaW5nKCUwQSUyMCUyMCUyMCUyMG1hcHBpbmclM0QlN0IlMjJRd2VuMk1vZUV4cGVydHMlMjIlM0ElMjBDdXN0b21FeHBlcnRzJTdEJTBBKSUwQSUwQSUyMyUyMENsZWFyJTIwYWxsJTIwcGF0Y2hlcyUwQWNsZWFyX3BhdGNoX21hcHBpbmcoKQ==",highlighted:`<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping, clear_patch_mapping

<span class="hljs-comment"># Register some patches</span>
register_patch_mapping(
    mapping={<span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>: CustomExperts}
)

<span class="hljs-comment"># Clear all patches</span>
clear_patch_mapping()`,lang:"python",wrap:!1}),o(n,e)},$$slots:{default:!0}}),y(w);var U=l(w,2),rl=r(U);c(rl,{name:"transformers.monkey_patching.get_patch_mapping",anchor:"transformers.monkey_patching.get_patch_mapping",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/monkey_patching.py#L198",parameters:[],returnDescription:`
<p>Dictionary mapping class names or patterns to replacement classes.</p>
`,returnType:`
<p><code>Dict[str, type[nn.Module]]</code></p>
`}),J(2),y(U);var j=l(U,2),nl=r(j);c(nl,{name:"transformers.monkey_patching.apply_patches",anchor:"transformers.monkey_patching.apply_patches",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/monkey_patching.py#L233",parameters:[{name:"mapping",val:": dict[str, type[torch.nn.Module]] | None = None"}],parametersDescription:[{anchor:"transformers.monkey_patching.apply_patches.mapping",description:`<strong>mapping</strong> (<code>dict[str, type[nn.Module]]</code>, <em>optional</em>) &#x2014;
Patches to apply instead of the registered ones, in the format of <code>register_patch_mapping</code>.`,name:"mapping"}]});var yl=l(nl,6);i(yl,{anchor:"transformers.monkey_patching.apply_patches.example",children:(n,p)=>{var e=d(),t=l(M(e),2);s(t,{code:"ZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMFF3ZW4yTW9lTW9kZWwlMkMlMjBRd2VuMk1vZUNvbmZpZyUwQWZyb20lMjB0cmFuc2Zvcm1lcnMubW9ua2V5X3BhdGNoaW5nJTIwaW1wb3J0JTIwcmVnaXN0ZXJfcGF0Y2hfbWFwcGluZyUyQyUyMGFwcGx5X3BhdGNoZXMlMEElMEElMjMlMjBSZWdpc3RlciUyMGElMjBwYXRjaCUwQXJlZ2lzdGVyX3BhdGNoX21hcHBpbmcoJTBBJTIwJTIwJTIwJTIwbWFwcGluZyUzRCU3QiUyMlF3ZW4yTW9lRXhwZXJ0cyUyMiUzQSUyMEN1c3RvbUV4cGVydHMlN0QlMEEpJTBBJTBBJTIzJTIwQXBwbHklMjBwYXRjaGVzJTIwd2l0aGluJTIwdGhlJTIwY29udGV4dCUwQXdpdGglMjBhcHBseV9wYXRjaGVzKCklM0ElMEElMjAlMjAlMjAlMjAlMjMlMjBUaGUlMjBtb2RlbCUyMHdpbGwlMjB1c2UlMjBDdXN0b21FeHBlcnRzJTIwaW5zdGVhZCUyMG9mJTIwUXdlbjJNb2VFeHBlcnRzJTBBJTIwJTIwJTIwJTIwbW9kZWwlMjAlM0QlMjBRd2VuMk1vZU1vZGVsKFF3ZW4yTW9lQ29uZmlnKCkpJTBBJTBBJTIzJTIwT3V0c2lkZSUyMHRoZSUyMGNvbnRleHQlMkMlMjBvcmlnaW5hbCUyMGNsYXNzZXMlMjBhcmUlMjByZXN0b3JlZCUwQSUyMyUyMFRoZSUyMG1vZGVsJTIwd2lsbCUyMHVzZSUyMFF3ZW4yTW9lRXhwZXJ0cyUyMGFnYWluJTBBbW9kZWwlMjAlM0QlMjBRd2VuMk1vZU1vZGVsKFF3ZW4yTW9lQ29uZmlnKCkp",highlighted:`<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> Qwen2MoeModel, Qwen2MoeConfig
<span class="hljs-keyword">from</span> transformers.monkey_patching <span class="hljs-keyword">import</span> register_patch_mapping, apply_patches

<span class="hljs-comment"># Register a patch</span>
register_patch_mapping(
    mapping={<span class="hljs-string">&quot;Qwen2MoeExperts&quot;</span>: CustomExperts}
)

<span class="hljs-comment"># Apply patches within the context</span>
<span class="hljs-keyword">with</span> apply_patches():
    <span class="hljs-comment"># The model will use CustomExperts instead of Qwen2MoeExperts</span>
    model = Qwen2MoeModel(Qwen2MoeConfig())

<span class="hljs-comment"># Outside the context, original classes are restored</span>
<span class="hljs-comment"># The model will use Qwen2MoeExperts again</span>
model = Qwen2MoeModel(Qwen2MoeConfig())`,lang:"python",wrap:!1}),o(n,e)},$$slots:{default:!0}}),y(j);var il=l(j,2);wl(il,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/monkey_patching.md"}),J(2),o(tl,u),Tl()}export{Gl as component};
