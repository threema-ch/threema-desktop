# When changing this file, make sure to update the operations/dockerfiles
# repository before pushing it, so that the CI can apply it!

ARG DEBIAN_VERSION=bogus-to-shut-up-dockerfile-warning
FROM debian:${DEBIAN_VERSION}

# Update apt cache and install dependencies.
RUN apt-get update \
 && DEBIAN_FRONTEND="noninteractive" apt-get install -y --no-install-recommends \
    apt-utils \
    bash-completion \
    build-essential \
    ca-certificates \
    clang-format \
    curl \
    git \
    jq \
    less \
    locales \
    libssl-dev \
    libxml2-utils \
    npm \
    pkg-config \
    procps \
    protobuf-compiler \
 && rm -rf /var/lib/apt/lists/*

# Setup locale.
RUN sed -i '/en_US.UTF-8/s/^# //g' /etc/locale.gen \
 && locale-gen
ENV LC_CTYPE=en_US.UTF-8 \
    LC_COLLATE=en_US.UTF-8 \
    LANGUAGE=en_US:en

# Install wasm-opt directly from binaryen release.
ARG BINARYEN_VERSION
RUN binaryen_archive="binaryen-version_${BINARYEN_VERSION}-$(uname -m)-linux.tar.gz" \
 && curl --proto '=https' --tlsv1.3 -OLSsf \
    "https://github.com/WebAssembly/binaryen/releases/download/version_${BINARYEN_VERSION}/${binaryen_archive}" \
 && tar -zxf "${binaryen_archive}" \
 && mv "binaryen-version_${BINARYEN_VERSION}/bin/wasm-opt" /bin/ \
 && rm -rf "${binaryen_archive}" "binaryen-version_${BINARYEN_VERSION}/"

# Add user
ARG USER_UID=1000
ARG USER_GID=1000
ARG USER_NAME=threema
RUN groupadd -g "${USER_GID}" -o "${USER_NAME}" \
 && useradd -l -m -u "${USER_UID}" -g "${USER_GID}" -o -s /bin/bash "${USER_NAME}" \
 && cp /etc/skel/.bashrc "/home/${USER_NAME}/.bashrc"
USER threema
WORKDIR "/home/${USER_NAME}"
RUN mkdir -p ~/.cache ~/.cargo/registry ~/.persistence \
 && touch ~/.persistence/.bash_history \
 && echo "export PROMPT_COMMAND='history -a' && export HISTFILE=/home/${USER_NAME}/.persistence/.bash_history" >> "/home/${USER_NAME}/.bashrc"

# Install Rust and configure it to not self-update or install missing targets.
#
# Note: We need nightly for rustc, rustfmt and clippy since many useful linters
# are _unstable_. We also need it for cargo-expand.
ARG RUST_VERSION
RUN curl --proto '=https' --tlsv1.3 -sSf "https://sh.rustup.rs" \
  | sh -s -- --default-toolchain "${RUST_VERSION}" --component rust-src -y
ENV PATH="/home/${USER_NAME}/.cargo/bin:${PATH}"
RUN rustup set auto-self-update disable \
 && rustup set auto-install disable \
 # TODO(desktop-client#103): Pin to a specific version the cargo dependencies
 && cargo install --locked cargo-deny@0.21.0 \
 && cargo install --locked cargo-expand \
 && cargo install --locked cargo-tarpaulin \
 && rustup component add llvm-tools \
 && rustup target add wasm32-unknown-unknown \
 && rustup toolchain install nightly --component rustfmt

 # Install all required Rust tools.
ARG WASM_BINDGEN_VERSION
RUN cargo_binstall_archive="cargo-binstall-$(uname -m)-unknown-linux-gnu.tgz" \
 && curl --proto '=https' --tlsv1.3 -OLSsf \
    "https://github.com/cargo-bins/cargo-binstall/releases/latest/download/${cargo_binstall_archive}" \
 && tar -zxf "${cargo_binstall_archive}" \
 && mv cargo-binstall ~/.cargo/bin/ \
 && rm -rf "${cargo_binstall_archive}" \
 && cargo binstall --no-confirm --locked \
    cargo-deny \
    cargo-expand \
    grcov \
    "wasm-bindgen-cli@${WASM_BINDGEN_VERSION}"

# Define entrypoint.
CMD ["/bin/bash"]
